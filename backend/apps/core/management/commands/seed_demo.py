"""Demo data for development: test logins with profiles, vacancies, applications and messages.

    python manage.py seed_demo            # add the demo data (safe to run again)
    python manage.py seed_demo --reset    # remove every demo account and what belongs to it

Demo accounts use the reserved .test domain (e.g. kamal@demo.test), so they never match a real
address, and --reset removes exactly those. Refuses to run when DEBUG is off (a live server),
unless --allow-production is given.
"""
from datetime import timedelta

from django.conf import settings
from django.core.management import call_command
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from apps.accounts.models import User
from apps.applications.models import Application
from apps.core.choices import Role
from apps.employees.models import EmployeeProfile
from apps.employers.models import EmployerProfile
from apps.jobs.models import Job
from apps.messaging.models import Conversation, Message

DEMO_EMAILS = r"[@.]demo\.test$"  # name@demo.test and name@company.demo.test
DEFAULT_PASSWORD = "Demo-pass-123"

EMPLOYEES = [
    {"email": "kamal@demo.test", "name": "Kamal Perera", "phone": "+94 77 100 2001", "profile": {
        "current_country": "Sri Lanka", "occupation": "Electrician", "industry": "Engineering & Construction",
        "experience_years": 6, "qualification": "NVQ Level 4 Electrical", "languages": "English, Sinhala, German A2",
        "preferred_country": "Germany", "about": "Industrial and domestic electrician, 6 years in Colombo and Dubai."}},
    {"email": "nimali@demo.test", "name": "Nimali Fernando", "phone": "+94 77 100 2002", "profile": {
        "current_country": "Sri Lanka", "occupation": "Registered Nurse", "industry": "Healthcare",
        "experience_years": 4, "qualification": "BSc Nursing", "languages": "English, Sinhala, German B1",
        "preferred_country": "Germany", "about": "ICU nurse at a private hospital in Kandy."}},
    {"email": "ruwan@demo.test", "name": "Ruwan Silva", "phone": "+94 77 100 2003", "profile": {
        "current_country": "Qatar", "occupation": "Heavy vehicle driver", "industry": "Transport & Logistics",
        "experience_years": 8, "qualification": "Heavy vehicle licence (GCC)", "languages": "English, Sinhala",
        "preferred_country": "Netherlands", "about": "Long-haul truck driver, accident-free for 8 years."}},
]

EMPLOYERS = [
    {"email": "hr@rheinbau.demo.test", "name": "Anna Becker", "phone": "+49 221 555 0100", "profile": {
        "company": "Rhein Bau GmbH", "country": "Germany", "industry": "Engineering & Construction",
        "website": "https://rheinbau.example", "company_size": "251–1,000", "verified": True,
        "about": "Building and civil engineering contractor in North Rhine-Westphalia."}},
    {"email": "jobs@liffeytech.demo.test", "name": "Sean Murphy", "phone": "+353 1 555 0200", "profile": {
        "company": "Liffey Tech Ltd", "country": "Ireland", "industry": "IT & Software",
        "website": "https://liffeytech.example", "company_size": "51–250", "verified": False,
        "about": "Software house building payment systems for European banks."}},
]

# Minimum years of experience for the starter jobs (only filled in where it is still empty).
STARTER_EXPERIENCE = {
    "Registered Nurse": 2, "Mechanical Engineer": 3, "Electrician": 3, "Software Developer": 2,
    "Chef de Partie": 3, "Truck Driver (CE)": 2, "Industrial Maintenance Technician": 3,
}

VACANCIES = [
    ("hr@rheinbau.demo.test", Job.Status.PUBLISHED, {
        "title": "Civil Site Engineer", "country": "Germany", "location": "Cologne, Germany",
        "industry": "Engineering & Construction", "route": "EU Blue Card", "contract": "Permanent",
        "salary_currency": "EUR", "salary": "52,000 – 64,000", "salary_period": "per year", "headcount": 2, "min_experience": 5,
        "description": "Lead site works on residential and road projects around Cologne, working with our planning team.",
        "requirements": "Degree in civil engineering\n5 years of site experience\nGerman B1 or willing to learn"}),
    ("hr@rheinbau.demo.test", Job.Status.PENDING, {
        "title": "Welder (MIG/MAG)", "country": "Germany", "location": "Düsseldorf, Germany",
        "industry": "Engineering & Construction", "route": "Skilled Worker Visa", "contract": "Permanent",
        "salary_currency": "EUR", "salary": "38,000", "salary_period": "per year", "headcount": 4, "min_experience": 3,
        "description": "Steel structure welding in our workshop and on site. Overtime paid, accommodation help for the first months.",
        "requirements": "Welding certificate (ISO 9606)\n3 years of experience"}),
    ("jobs@liffeytech.demo.test", Job.Status.PENDING, {
        "title": "Junior QA Tester", "country": "Ireland", "location": "Dublin, Ireland",
        "industry": "IT & Software", "route": "General Employment Permit", "contract": "Fixed term",
        "salary_currency": "EUR", "salary": "34,000", "salary_period": "per year", "headcount": 1, "min_experience": 0,
        "description": "Test our web and mobile banking apps with the QA team. Training given; a good start in software.",
        "requirements": "Degree or diploma in IT\nGood written English"}),
]

# (employee, job title, status, cover note)
APPLICATIONS = [
    ("kamal@demo.test", "Electrician", Application.Status.SHORTLISTED, "I have 6 years of industrial wiring experience."),
    ("kamal@demo.test", "Civil Site Engineer", Application.Status.SUBMITTED, ""),
    ("nimali@demo.test", "Registered Nurse", Application.Status.INTERVIEW, "ICU nurse, German B1 certificate attached."),
    ("ruwan@demo.test", "Truck Driver (CE)", Application.Status.REVIEWING, "8 years of long-haul driving in Qatar."),
]

# (user, subject, job title or None, [(from_admin, body), ...]); the last admin reply is left unread.
CONVERSATIONS = [
    ("kamal@demo.test", "Question about the Electrician job", "Electrician", [
        (False, "Hello, do I need my German certificate before applying, or can I do it later?"),
        (True, "Hello Kamal, you can apply now. We help with the recognition of your qualification after an offer."),
    ]),
    ("nimali@demo.test", "Interview date", "Registered Nurse", [
        (True, "Hello Nimali, the hospital would like a video interview next week. Which days suit you?"),
    ]),
    ("hr@rheinbau.demo.test", "Welder vacancy", "Welder (MIG/MAG)", [
        (False, "We posted the welder vacancy. Can you check it soon? We would like to start interviews this month."),
    ]),
]


class Command(BaseCommand):
    help = "Add demo logins and sample data for development (or remove them with --reset)."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="Remove every demo.test account and its data.")
        parser.add_argument("--password", default=DEFAULT_PASSWORD, help=f"Password for new demo accounts (default {DEFAULT_PASSWORD}).")
        parser.add_argument("--allow-production", action="store_true", help="Run even when DEBUG is off.")

    def handle(self, *args, **opts):
        if not settings.DEBUG and not opts["allow_production"]:
            raise CommandError("DEBUG is off: this looks like a live server. Use --allow-production if you really mean it.")
        if opts["reset"]:
            self.reset()
        else:
            self.seed(opts["password"])

    @transaction.atomic
    def reset(self):
        demo = User.objects.filter(email__iregex=DEMO_EMAILS)
        jobs = Job.objects.filter(employer__in=demo).delete()[1].get("jobs.Job", 0)
        users = demo.count()
        demo.delete()  # profiles, applications and conversations go with the accounts
        self.stdout.write(self.style.SUCCESS(f"Removed {users} demo accounts and {jobs} of their vacancies."))

    @transaction.atomic
    def seed(self, password):
        if not Job.objects.exists():
            call_command("seed_jobs", stdout=self.stdout)
        filled = 0
        for title, years in STARTER_EXPERIENCE.items():
            filled += Job.objects.filter(title=title, min_experience__isnull=True).update(min_experience=years)

        users = {}
        created = 0
        for row, role, model in [*((r, Role.EMPLOYEE, EmployeeProfile) for r in EMPLOYEES),
                                 *((r, Role.EMPLOYER, EmployerProfile) for r in EMPLOYERS)]:
            user = User.objects.filter(email=row["email"]).first()
            if user is None:
                user = User.objects.create_user(row["email"], password, name=row["name"], phone=row["phone"], role=role)
                model.objects.create(user=user, **row["profile"])
                created += 1
            users[row["email"]] = user

        for email, status, fields in VACANCIES:
            Job.objects.get_or_create(title=fields["title"], employer=users[email],
                                      defaults={**fields, "status": status, "created_by": users[email]})

        def job(title):
            return Job.objects.filter(title=title).order_by("id").first()

        for email, title, status, note in APPLICATIONS:
            if job(title):
                Application.objects.get_or_create(job=job(title), employee=users[email],
                                                  defaults={"status": status, "cover_note": note})

        admin = User.objects.filter(is_superuser=True).order_by("id").first()
        now = timezone.now()
        for email, subject, title, messages in CONVERSATIONS:
            user = users[email]
            if Conversation.objects.filter(user=user, subject=subject).exists():
                continue
            start = now - timedelta(hours=len(messages) + 1)
            convo = Conversation.objects.create(user=user, subject=subject, job=job(title) if title else None,
                                                created_by=user if not messages[0][0] else None, last_message_at=start)
            for i, (from_admin, body) in enumerate(messages):
                at = start + timedelta(hours=i)
                last = i == len(messages) - 1
                msg = Message.objects.create(conversation=convo, sender=admin if from_admin else user,
                                             from_admin=from_admin, body=body,
                                             read_at=None if last else at + timedelta(minutes=30))
                Message.objects.filter(pk=msg.pk).update(created_at=at)
            convo.last_message_at = start + timedelta(hours=len(messages) - 1)
            convo.save(update_fields=["last_message_at"])

        self.stdout.write(self.style.SUCCESS(
            f"Demo data ready: {created} new accounts, experience filled on {filled} starter jobs."))
        if created:
            self.stdout.write(f"New demo accounts use the password: {password}")
        self.stdout.write("Logins: " + ", ".join(users))
