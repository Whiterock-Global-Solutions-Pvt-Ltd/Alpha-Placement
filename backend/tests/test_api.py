"""End-to-end API tests. Run: python manage.py test"""
from unittest.mock import patch

from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from apps.accounts.models import AuthToken, User
from apps.jobs.models import Job

PASSWORD = "Strong-pass-981"
EMPLOYEE = {
    "email": "Nimal@Test.com", "password": PASSWORD, "name": "Nimal Perera", "phone": "+94771234567",
    "occupation": "Registered nurse", "industry": "Healthcare", "experience_years": 5,
    "current_country": "Sri Lanka", "preferred_country": "Germany",
}
EMPLOYER = {
    "email": "hr@acme.de", "password": PASSWORD, "name": "Anna Schmidt", "phone": "+4930123456",
    "company": "Acme GmbH", "country": "Germany", "industry": "Healthcare", "website": "acme.de", "company_size": "51–250",
}
JOB = {
    "title": "Care worker", "country": "Germany", "location": "Berlin", "industry": "Healthcare",
    "contract": "Permanent", "description": "Care workers needed for a Berlin care home, full time.", "headcount": 3,
}


@override_settings(REST_FRAMEWORK={
    **__import__("django.conf", fromlist=["settings"]).settings.REST_FRAMEWORK,
    "DEFAULT_THROTTLE_CLASSES": [],
})
@override_settings(MEDIA_ROOT=__import__("tempfile").mkdtemp(prefix="alpha-test-media-"))  # keep test uploads out of media/
class ApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser("admin@alpha.test", PASSWORD)
        cls.job = Job.objects.create(**JOB, status=Job.Status.PUBLISHED)

    def setUp(self):
        cache.clear()  # login-failure counters

    def client_for(self, token=None):
        c = APIClient()
        if token:
            c.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        return c

    def login(self, email, role):
        r = self.client_for().post("/api/v1/auth/login/", {"email": email, "password": PASSWORD, "role": role}, format="json")
        self.assertEqual(r.status_code, 200, r.content)
        return self.client_for(r.data["token"])

    def register(self, kind, data):
        r = self.client_for().post(f"/api/v1/auth/register/{kind}/", data, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        return self.client_for(r.data["token"]), r.data["user"]["id"]

    # ----- auth ---------------------------------------------------------------

    def test_register_login_logout(self):
        emp, _ = self.register("employee", EMPLOYEE)
        me = emp.get("/api/v1/auth/me/").data
        self.assertEqual((me["email"], me["role"], me["has_password"]), ("nimal@test.com", "employee", True))

        # Same email again, missing occupation, weak password
        r = self.client_for().post("/api/v1/auth/register/employee/", EMPLOYEE, format="json")
        self.assertIn("already exists", r.data["email"][0])
        r = self.client_for().post("/api/v1/auth/register/employee/", {**EMPLOYEE, "email": "x@test.com", "occupation": ""}, format="json")
        self.assertEqual(r.data["occupation"][0], "Please enter your occupation.")
        r = self.client_for().post("/api/v1/auth/register/employee/", {**EMPLOYEE, "email": "y@test.com", "password": "onlyletterslong"}, format="json")
        self.assertIn("letters and numbers", str(r.data))

        # Wrong portal = wrong credentials
        r = self.client_for().post("/api/v1/auth/login/", {"email": "nimal@test.com", "password": PASSWORD, "role": "employer"}, format="json")
        self.assertEqual(r.data["detail"], "Email or password is incorrect.")

        self.assertEqual(emp.post("/api/v1/auth/logout/").status_code, 204)
        self.assertEqual(emp.get("/api/v1/auth/me/").status_code, 401)

    def test_login_throttle(self):
        self.register("employee", EMPLOYEE)
        for _ in range(5):
            self.client_for().post("/api/v1/auth/login/", {"email": "nimal@test.com", "password": "wrong-1", "role": "employee"}, format="json")
        r = self.client_for().post("/api/v1/auth/login/", {"email": "nimal@test.com", "password": PASSWORD, "role": "employee"}, format="json")
        self.assertEqual(r.status_code, 429)

    def test_change_password_logs_out_other_sessions(self):
        emp, _ = self.register("employee", EMPLOYEE)
        other = self.login("nimal@test.com", "employee")
        r = emp.post("/api/v1/auth/password/", {"current": "nope", "password": "New-pass-12345"}, format="json")
        self.assertEqual(r.data["current"][0], "Your current password is incorrect.")
        r = emp.post("/api/v1/auth/password/", {"current": PASSWORD, "password": "New-pass-12345"}, format="json")
        self.assertEqual(r.data["detail"], "Password changed.")
        self.assertEqual(emp.get("/api/v1/auth/me/").status_code, 200)
        self.assertEqual(other.get("/api/v1/auth/me/").status_code, 401)

    def test_tokens_are_stored_hashed(self):
        r = self.client_for().post("/api/v1/auth/register/employee/", EMPLOYEE, format="json")
        self.assertFalse(AuthToken.objects.filter(key_hash=r.data["token"]).exists())
        self.assertTrue(AuthToken.objects.filter(key_hash=AuthToken.hash(r.data["token"])).exists())

    # ----- employee portal ------------------------------------------------------

    def test_employee_flow(self):
        emp, emp_id = self.register("employee", EMPLOYEE)
        self.assertEqual(self.client_for().get("/api/v1/jobs/").status_code, 401)

        jobs = emp.get("/api/v1/jobs/?industry=Healthcare").data["results"]
        self.assertEqual([j["title"] for j in jobs], ["Care worker"])
        self.assertEqual(set(jobs[0]) >= {"id", "company", "applicants", "employer_id", "requirements"}, True)

        cv = SimpleUploadedFile("cv.pdf", b"%PDF-1.4 test", content_type="application/pdf")
        r = emp.patch("/api/v1/employee/profile/", {"about": "Ten years on wards."}, format="json")
        self.assertEqual(r.status_code, 200, r.content)
        r = emp.post("/api/v1/employee/profile/cv/", {"file": cv}, format="multipart")
        self.assertEqual(r.status_code, 200, r.content)
        self.assertEqual(r.data["cv"]["name"], "cv.pdf")

        r = emp.post("/api/v1/employee/applications/", {"job_id": self.job.id, "cover_note": "Available now"}, format="json")
        self.assertEqual(r.status_code, 201)
        app_id = r.data["id"]
        self.assertNotIn("admin_note", r.data)
        r = emp.post("/api/v1/employee/applications/", {"job_id": self.job.id}, format="json")
        self.assertEqual(r.data["detail"], "You have already applied for this job.")
        emp.post(f"/api/v1/employee/applications/{app_id}/withdraw/")
        self.assertEqual(emp.post("/api/v1/employee/applications/", {"job_id": self.job.id}, format="json").status_code, 201)

        # A closed job stays visible to someone who applied; a pending one is hidden.
        Job.objects.filter(pk=self.job.pk).update(status=Job.Status.CLOSED)
        self.assertEqual(emp.get(f"/api/v1/jobs/{self.job.id}/").status_code, 200)
        pending = Job.objects.create(**JOB, status=Job.Status.PENDING)
        self.assertEqual(emp.get(f"/api/v1/jobs/{pending.id}/").status_code, 404)

        # Never the admin or employer areas
        for url in ("/api/v1/admin/stats/", "/api/v1/admin/employees/", "/api/v1/employer/vacancies/"):
            self.assertEqual(emp.get(url).status_code, 403, url)

    # ----- employer portal ------------------------------------------------------

    def test_employer_flow(self):
        boss, boss_id = self.register("employer", EMPLOYER)
        profile = boss.get("/api/v1/employer/profile/").data
        self.assertEqual((profile["website"], profile["verified"], profile["company"]), ("https://acme.de", False, "Acme GmbH"))

        r = boss.post("/api/v1/employer/vacancies/", {**JOB, "status": "published", "employer_id": None}, format="json")
        self.assertEqual((r.status_code, r.data["status"], r.data["employer_id"]), (201, "pending", boss_id))
        self.assertEqual(r.data["company"], "Acme GmbH")
        r = boss.post(f"/api/v1/employer/vacancies/{r.data['id']}/close/")
        self.assertEqual(r.data["status"], "closed")

        r = boss.post("/api/v1/employer/vacancies/", {**JOB, "description": "short"}, format="json")
        self.assertIn("at least 20 characters", r.data["description"][0])

    # ----- admin panel ----------------------------------------------------------

    def test_admin_flow(self):
        emp, emp_id = self.register("employee", EMPLOYEE)
        boss, boss_id = self.register("employer", EMPLOYER)
        adm = self.login("admin@alpha.test", "admin")
        vacancy = boss.post("/api/v1/employer/vacancies/", JOB, format="json").data
        app = emp.post("/api/v1/employee/applications/", {"job_id": self.job.id}, format="json").data
        self.client_for().post("/api/v1/enquiries/", {"audience": "employer", "name": "Ann", "company": "X", "email": "a@x.com"}, format="json")

        stats = adm.get("/api/v1/admin/stats/").data
        self.assertEqual(
            {k: stats[k] for k in ("employees", "employers", "pendingJobs", "newApplications", "newEnquiries", "unverifiedEmployers")},
            {"employees": 1, "employers": 1, "pendingJobs": 1, "newApplications": 1, "newEnquiries": 1, "unverifiedEmployers": 1},
        )

        # Employees: list with filters, full details, edit
        rows = adm.get("/api/v1/admin/employees/?q=nurse&industry=Healthcare&status=active").data["results"]
        self.assertEqual([r["id"] for r in rows], [emp_id])
        detail = adm.get(f"/api/v1/admin/employees/{emp_id}/").data
        self.assertEqual((detail["applications"], detail["phone"], detail["status"]), (1, "+94771234567", "active"))
        r = adm.patch(f"/api/v1/admin/employees/{emp_id}/", {"name": "Nimal P.", "occupation": "Nurse"}, format="json")
        self.assertEqual(r.data["name"], "Nimal P.")

        # Employers: unverified filter, verify, vacancies count
        rows = adm.get("/api/v1/admin/employers/?status=unverified").data["results"]
        self.assertEqual((rows[0]["id"], rows[0]["vacancies"]), (boss_id, 1))
        self.assertTrue(adm.post(f"/api/v1/admin/employers/{boss_id}/verify/", {"verified": True}, format="json").data["verified"])

        # Jobs: publish the vacancy, create one, filter by employer
        self.assertEqual(adm.patch(f"/api/v1/admin/jobs/{vacancy['id']}/", {"status": "published"}, format="json").data["status"], "published")
        r = adm.post("/api/v1/admin/jobs/", {**JOB, "title": "Chef", "industry": "Hospitality & Agri-food", "status": "published", "employer_id": boss_id}, format="json")
        self.assertEqual((r.status_code, r.data["company"]), (201, "Acme GmbH"))
        self.assertEqual(len(adm.get(f"/api/v1/admin/jobs/?employer={boss_id}").data["results"]), 2)

        # Applications: status + internal note; the employee never sees the note
        adm.patch(f"/api/v1/admin/applications/{app['id']}/", {"status": "shortlisted", "admin_note": "Strong"}, format="json")
        mine = emp.get("/api/v1/employee/applications/").data["results"][0]
        self.assertEqual(mine["status"], "shortlisted")
        self.assertNotIn("admin_note", mine)

        # Enquiries: status, delete
        enquiry = adm.get("/api/v1/admin/enquiries/?status=new").data["results"][0]
        adm.patch(f"/api/v1/admin/enquiries/{enquiry['id']}/", {"status": "contacted"}, format="json")
        self.assertEqual(adm.delete(f"/api/v1/admin/enquiries/{enquiry['id']}/").status_code, 204)

        # Suspend ends sessions and blocks login; admins are protected; delete works
        adm.post(f"/api/v1/admin/users/{emp_id}/status/", {"status": "suspended"}, format="json")
        self.assertEqual(emp.get("/api/v1/auth/me/").status_code, 401)
        r = self.client_for().post("/api/v1/auth/login/", {"email": "nimal@test.com", "password": PASSWORD, "role": "employee"}, format="json")
        self.assertEqual(r.status_code, 403)
        self.assertEqual(adm.post(f"/api/v1/admin/users/{self.admin.id}/status/", {"status": "suspended"}, format="json").status_code, 404)
        self.assertEqual(adm.delete(f"/api/v1/admin/users/{boss_id}/").status_code, 204)
        self.assertIsNone(Job.objects.get(pk=vacancy["id"]).employer_id)

    def test_public_counts_and_enquiry(self):
        self.assertEqual(self.client_for().get("/api/v1/jobs/counts/").data, {"Healthcare": 1})
        r = self.client_for().post("/api/v1/enquiries/", {"audience": "employee", "name": "Kamal"}, format="json")
        self.assertIn("phone number or email", str(r.data))

    # ----- messages -------------------------------------------------------------

    def test_messages(self):
        emp, emp_id = self.register("employee", EMPLOYEE)
        boss, boss_id = self.register("employer", EMPLOYER)
        adm = self.login("admin@alpha.test", "admin")

        # Admin sends a job to the employee and the employer at once: one thread each
        r = adm.post("/api/v1/admin/conversations/", {
            "user_ids": [emp_id, boss_id], "subject": "New job: Care worker", "job_id": self.job.id,
            "body": "We think this job suits you.",
        }, format="json")
        self.assertEqual((r.status_code, r.data["sent"]), (201, 2))
        self.assertEqual(adm.post("/api/v1/admin/conversations/", {"user_ids": [self.admin.id], "subject": "x", "body": "x"}, format="json").status_code, 400)

        # The employee sees only their own thread, with an unread badge
        self.assertEqual(emp.get("/api/v1/auth/me/").data["unread_messages"], 1)
        threads = emp.get("/api/v1/messages/").data["results"]
        self.assertEqual(len(threads), 1)
        t = threads[0]
        self.assertEqual((t["unread"], t["job_title"], t["last_from_admin"]), (1, "Care worker", True))

        # Opening marks it read; the reply reaches the admin
        detail = emp.get(f"/api/v1/messages/{t['id']}/").data
        self.assertEqual([m["sender_name"] for m in detail["messages"]], ["Alpha Placement"])
        self.assertEqual(emp.get("/api/v1/auth/me/").data["unread_messages"], 0)
        emp.post(f"/api/v1/messages/{t['id']}/reply/", {"body": "Yes please, I am interested."}, format="json")
        self.assertEqual(adm.get("/api/v1/admin/stats/").data["unreadMessages"], 1)

        admin_view = adm.get(f"/api/v1/admin/conversations/?user={emp_id}").data["results"][0]
        self.assertEqual((admin_view["unread"], admin_view["user_role"], admin_view["last_message"]),
                         (1, "employee", "Yes please, I am interested."))
        employer_view = adm.get("/api/v1/admin/conversations/?q=acme").data["results"][0]
        self.assertEqual(employer_view["company"], "Acme GmbH")

        full = adm.get(f"/api/v1/admin/conversations/{t['id']}/").data
        self.assertEqual([m["from_admin"] for m in full["messages"]], [True, False])
        self.assertEqual(adm.get("/api/v1/admin/stats/").data["unreadMessages"], 0)
        adm.post(f"/api/v1/admin/conversations/{t['id']}/reply/", {"body": "Great, interview on Monday."}, format="json")

        # Employers and employees cannot read each other's threads; users can start a thread too
        self.assertEqual(boss.get(f"/api/v1/messages/{t['id']}/").status_code, 404)
        r = boss.post("/api/v1/messages/", {"subject": "Question", "body": "When can we interview?"}, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(adm.get("/api/v1/admin/conversations/?unread=1&role=employer").data["count"], 1)
        self.assertEqual(adm.get("/api/v1/messages/").status_code, 403)


class AdminSetupTests(TestCase):
    """The first admin account is created once from the admin log-in page, then never again."""

    URL = "/api/v1/auth/admin-setup/"
    BODY = {"name": "Owner", "email": "Owner@Alpha.test", "password": PASSWORD}

    def setUp(self):
        cache.clear()

    @override_settings(DEBUG=True, ADMIN_SETUP_KEY="")
    def test_first_admin_only_once(self):
        c = APIClient()
        self.assertEqual(c.get(self.URL).json(), {"needed": True, "key_required": False, "enabled": True})
        r = c.post(self.URL, self.BODY, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        self.assertEqual(r.json()["user"]["role"], "admin")
        owner = User.objects.get(email="owner@alpha.test")
        self.assertTrue(owner.is_superuser)
        # The form is gone and a second attempt is refused.
        self.assertFalse(c.get(self.URL).json()["needed"])
        r = c.post(self.URL, {**self.BODY, "email": "intruder@x.test"}, format="json")
        self.assertEqual(r.status_code, 403)
        self.assertFalse(User.objects.filter(email="intruder@x.test").exists())
        # The new admin can log in normally.
        r = c.post("/api/v1/auth/login/", {"email": "owner@alpha.test", "password": PASSWORD, "role": "admin"}, format="json")
        self.assertEqual(r.status_code, 200)

    @override_settings(DEBUG=False, ADMIN_SETUP_KEY="s3cret-setup-key")
    def test_key_checked_and_throttled(self):
        c = APIClient()
        self.assertEqual(c.get(self.URL).json(), {"needed": True, "key_required": True, "enabled": True})
        r = c.post(self.URL, {**self.BODY, "key": "wrong"}, format="json")
        self.assertEqual(r.status_code, 400)
        self.assertFalse(User.objects.exists())
        r = c.post(self.URL, {**self.BODY, "key": "s3cret-setup-key"}, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        cache.clear()
        User.objects.all().delete()
        for _ in range(5):
            c.post(self.URL, {**self.BODY, "key": "wrong"}, format="json")
        r = c.post(self.URL, {**self.BODY, "key": "s3cret-setup-key"}, format="json")
        self.assertEqual(r.status_code, 429)

    @override_settings(DEBUG=False, ADMIN_SETUP_KEY="")
    def test_off_in_production_without_key(self):
        c = APIClient()
        self.assertFalse(c.get(self.URL).json()["enabled"])
        self.assertEqual(c.post(self.URL, self.BODY, format="json").status_code, 403)
        self.assertFalse(User.objects.exists())

    @override_settings(DEBUG=True, ADMIN_SETUP_KEY="")
    def test_weak_password_and_missing_name(self):
        c = APIClient()
        self.assertEqual(c.post(self.URL, {**self.BODY, "password": "short"}, format="json").status_code, 400)
        self.assertEqual(c.post(self.URL, {**self.BODY, "name": ""}, format="json").status_code, 400)
        self.assertFalse(User.objects.exists())


class GoogleLoginTests(TestCase):
    """"Continue with Google" for both portals. Google's token check is replaced by a stub."""

    URL = "/api/v1/auth/google/"

    def google(self, role=None, sub="g-1", email="boss@gmail.com", verified=True):
        profile = {"sub": sub, "email": email, "email_verified": verified, "name": "Ravi Silva"}
        body = {"id_token": "token", **({"role": role} if role else {})}
        with patch("apps.accounts.views.verify_id_token", return_value=profile):
            return APIClient().post(self.URL, body, format="json")

    def test_employer_sign_up_then_log_in(self):
        r = self.google("employer")
        self.assertEqual((r.status_code, r.data["is_new"], r.data["user"]["role"]), (201, True, "employer"))
        user = User.objects.get(email="boss@gmail.com")
        self.assertEqual(user.employer_profile.company, "")
        self.assertFalse(user.has_usable_password())

        r = self.google("employer")
        self.assertEqual((r.status_code, r.data["is_new"]), (200, False))
        # The same Google account cannot be used on the employee portal.
        self.assertEqual(self.google("employee").data["code"], "other_role")

    def test_employee_is_default_and_links_existing_account(self):
        r = self.google()
        self.assertEqual((r.status_code, r.data["user"]["role"]), (201, "employee"))
        User.objects.create_user("hr@acme.de", PASSWORD, role="employer", name="Anna")
        r = self.google("employer", sub="g-2", email="hr@acme.de")
        self.assertEqual((r.status_code, r.data["is_new"]), (200, False))
        self.assertEqual(User.objects.get(email="hr@acme.de").google_id, "g-2")

    def test_refusals(self):
        User.objects.create_superuser("admin@alpha.test", PASSWORD)
        self.assertEqual(self.google("employer", email="admin@alpha.test").data["code"], "other_role")
        self.assertEqual(self.google("admin").data["code"], "google_failed")
        self.assertEqual(self.google("employer", verified=False).data["code"], "google_unverified")


@override_settings(MEDIA_ROOT=__import__("tempfile").mkdtemp(prefix="alpha-test-media-"))
class JobImageTests(TestCase):
    """Admins add a photo or flyer to a job; everyone who can see the job gets its URL."""

    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser("admin@alpha.test", PASSWORD)
        cls.job = Job.objects.create(**JOB, status=Job.Status.PUBLISHED)

    def setUp(self):
        cache.clear()
        self.c = APIClient()
        self.c.force_authenticate(self.admin)

    @staticmethod
    def png(name="flyer.png"):
        import io
        from PIL import Image
        buf = io.BytesIO()
        Image.new("RGB", (40, 20), (31, 79, 224)).save(buf, "PNG")
        return SimpleUploadedFile(name, buf.getvalue(), content_type="image/png")

    def test_upload_replace_remove(self):
        url = f"/api/v1/admin/jobs/{self.job.id}/image/"
        r = self.c.post(url, {"image": self.png()}, format="multipart")
        self.assertEqual(r.status_code, 200, r.content)
        first = r.json()["image"]
        self.assertTrue(first.startswith("http://testserver/media/jobs/") and first.endswith(".png"), first)
        old_path = Job.objects.get(pk=self.job.pk).image.path
        # Replacing deletes the old file.
        r = self.c.post(url, {"image": self.png()}, format="multipart")
        self.assertNotEqual(r.json()["image"], first)
        self.assertFalse(__import__("os").path.exists(old_path))
        # Employees see the image URL on the published job.
        emp = User.objects.create_user("e@x.test", PASSWORD, role="employee", name="E")
        ec = APIClient(); ec.force_authenticate(emp)
        self.assertTrue(ec.get(f"/api/v1/jobs/{self.job.id}/").json()["image"])
        # Remove.
        r = self.c.delete(url)
        self.assertIsNone(r.json()["image"])

    def test_rejects_non_images_and_non_admins(self):
        url = f"/api/v1/admin/jobs/{self.job.id}/image/"
        fake = SimpleUploadedFile("x.png", b"not an image", content_type="image/png")
        self.assertEqual(self.c.post(url, {"image": fake}, format="multipart").status_code, 400)
        pdf = SimpleUploadedFile("x.pdf", b"%PDF-1.4", content_type="application/pdf")
        self.assertEqual(self.c.post(url, {"image": pdf}, format="multipart").status_code, 400)
        emp = User.objects.create_user("e2@x.test", PASSWORD, role="employee", name="E")
        ec = APIClient(); ec.force_authenticate(emp)
        self.assertEqual(ec.post(url, {"image": self.png()}, format="multipart").status_code, 403)


class JobExperienceTests(TestCase):
    """A job can state the minimum years of experience: empty (not stated), 0 (none needed) or 1-40."""

    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser("admin@alpha.test", PASSWORD)

    def setUp(self):
        cache.clear()
        self.c = APIClient()
        self.c.force_authenticate(self.admin)

    def test_min_experience(self):
        r = self.c.post("/api/v1/admin/jobs/", {**JOB, "min_experience": 3}, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        self.assertEqual(r.json()["min_experience"], 3)
        url = f"/api/v1/admin/jobs/{r.json()['id']}/"
        for value in (0, None):
            r = self.c.patch(url, {"min_experience": value}, format="json")
            self.assertEqual(r.json()["min_experience"], value, r.content)
        for bad in (-1, 41):
            r = self.c.patch(url, {"min_experience": bad}, format="json")
            self.assertEqual(r.status_code, 400, r.content)
        # Left out: stays as it was (null), and old jobs without it still load.
        r = self.c.post("/api/v1/admin/jobs/", JOB, format="json")
        self.assertIsNone(r.json()["min_experience"])


@override_settings(MEDIA_ROOT=__import__("tempfile").mkdtemp(prefix="alpha-test-media-"))
class CvTests(TestCase):
    """Employees upload one CV; only they and admins can open it, never through a public link."""

    PDF = b"%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF"

    @classmethod
    def setUpTestData(cls):
        from apps.employees.models import EmployeeProfile
        cls.admin = User.objects.create_superuser("admin@alpha.test", PASSWORD)
        cls.emp = User.objects.create_user("cv@x.test", PASSWORD, role="employee", name="Cv Person")
        EmployeeProfile.objects.create(user=cls.emp, occupation="Nurse")
        cls.other = User.objects.create_user("other@x.test", PASSWORD, role="employee", name="Other")
        EmployeeProfile.objects.create(user=cls.other, occupation="Cook")
        cls.employer = User.objects.create_user("boss@x.test", PASSWORD, role="employer", name="Boss")

    def setUp(self):
        cache.clear()
        self.c = APIClient()
        self.c.force_authenticate(self.emp)

    @staticmethod
    def close(response):
        """Close a file response like the server does, without closing the test database connection."""
        from django.core.signals import request_finished
        from django.db import close_old_connections
        request_finished.disconnect(close_old_connections)
        try:
            response.close()
        finally:
            request_finished.connect(close_old_connections)

    def upload(self, name="My CV.pdf", body=None):
        return self.c.post("/api/v1/employee/profile/cv/",
                           {"file": SimpleUploadedFile(name, body or self.PDF)}, format="multipart")

    def test_upload_view_replace_remove(self):
        r = self.upload()
        self.assertEqual(r.status_code, 200, r.content)
        self.assertEqual(r.json()["cv"]["name"], "My CV.pdf")
        self.assertEqual(r.json()["cv"]["size"], len(self.PDF))
        r = self.c.get("/api/v1/employee/profile/cv/")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r["Content-Type"], "application/pdf")
        self.assertIn("inline", r["Content-Disposition"])
        self.assertEqual(b"".join(r.streaming_content), self.PDF)
        from apps.employees.models import EmployeeProfile
        first = EmployeeProfile.objects.get(user=self.emp).cv
        self.assertFalse(first.url.startswith("http"))  # stored privately, path not exposed by the API
        # Replacing deletes the old file; a Word file downloads instead of opening.
        r = self.upload("cv.docx", b"PK\x03\x04" + b"0" * 40)
        self.assertEqual(r.status_code, 200, r.content)
        self.assertFalse(first.storage.exists(first.name))
        r = self.c.get("/api/v1/employee/profile/cv/")
        self.assertIn("attachment", r["Content-Disposition"])
        self.close(r)  # the server closes the file after sending it; Windows cannot delete an open file
        new = EmployeeProfile.objects.get(user=self.emp).cv
        r = self.c.delete("/api/v1/employee/profile/cv/")
        self.assertIsNone(r.json()["cv"])
        self.assertFalse(new.storage.exists(new.name))
        self.assertEqual(self.c.get("/api/v1/employee/profile/cv/").status_code, 404)

    def test_bad_files_refused(self):
        for name, body in [("cv.pdf", b"<html><script>alert(1)</script>"), ("cv.exe", b"MZ" + b"0" * 20),
                           ("cv.pdf", b"%PDF-" + b"0" * (5 * 1024 * 1024))]:
            r = self.upload(name, body)
            self.assertEqual(r.status_code, 400, (name, r.content))

    def test_who_can_open_it(self):
        self.upload()
        url = f"/api/v1/admin/employees/{self.emp.id}/cv/"
        for user in (self.other, self.employer):
            self.c.force_authenticate(user)
            self.assertIn(self.c.get(url).status_code, (403, 404))
        self.c.force_authenticate(self.admin)
        r = self.c.get(url)
        self.assertEqual(r.status_code, 200)
        self.assertEqual(b"".join(r.streaming_content), self.PDF)
        # The other employee's own CV endpoint shows only their own (none).
        self.c.force_authenticate(self.other)
        self.assertEqual(self.c.get("/api/v1/employee/profile/cv/").status_code, 404)

    def test_deleting_employee_removes_file(self):
        self.upload()
        from apps.employees.models import EmployeeProfile
        f = EmployeeProfile.objects.get(user=self.emp).cv
        self.emp.delete()
        self.assertFalse(f.storage.exists(f.name))
