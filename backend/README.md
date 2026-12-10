# Alpha Placement API (Django)

REST API for the Alpha Placement website: employee and employer accounts, jobs, applications,
enquiries and the admin panel. Built with **Django + Django REST Framework**, **PostgreSQL**
and **AWS S3** for uploaded files.

The data model matches the tables in `frontend/lib/db.ts` (users, employees, employers, jobs,
applications, enquiries), with the same status values, industries and contract types, so the
Next.js app can move from its built-in SQLite database to this API.

## Folder structure

```
backend/
  manage.py
  requirements.txt
  docker-compose.yml        local PostgreSQL for development
  .env.example              copy to .env
  config/
    settings/
      base.py               shared settings (database, S3, auth, API)
      dev.py                local development
      prod.py               production (HTTPS, security headers, logging)
    urls.py                 /api/v1/ and the Django admin
    api_urls.py             every API route, in one place
  apps/
    core/                   shared code: base model, S3 storage, permissions, choices, upload rules
    accounts/               User model (email login, roles: employee / employer / admin), sign-up
    employees/              employee profile, CV + passport upload
    employers/              employer (company) profile, logo upload
    jobs/                   vacancies: employee view, employer posting, admin management
    applications/           employees applying for jobs, admin status updates
    enquiries/              public Contact form, admin follow-up
    dashboard/              admin dashboard counts
```

Each app has the same files: `models.py` (tables), `serializers.py` (JSON in/out and checks),
`views.py` (API endpoints), `admin.py` (Django admin screens) and `migrations/`.

## Run it locally (Windows)

Needs Python 3.12+ and Docker Desktop (for PostgreSQL).

```powershell
cd backend
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

copy .env.example .env          # then set DJANGO_SECRET_KEY and POSTGRES_PASSWORD
docker compose up -d db         # starts PostgreSQL on localhost:55432

python manage.py migrate        # creates the tables
python manage.py seed_jobs      # adds the 7 starter jobs (only if there are none)
python manage.py createsuperuser
python manage.py runserver 8000
```

- API: http://localhost:8000/api/v1/health/
- Django admin: http://localhost:8000/django-admin/

Generate a secret key with:
`python -c "import secrets; print(secrets.token_urlsafe(50))"`

## Logging in from the frontend

`POST /api/v1/auth/login/` with `{"email", "password"}` returns `access` (valid 15 minutes) and
`refresh` (7 days) tokens. Send `Authorization: Bearer <access>` with each request and get a
new access token from `POST /api/v1/auth/token/refresh/` with `{"refresh"}`.

Suspended users (`is_active = false`) cannot log in.

## API endpoints (`/api/v1/...`)

| Who | Method and path | What |
|---|---|---|
| Anyone | `GET health/` | API and database status |
| Anyone | `POST enquiries/` | Contact form (limited to 10 per hour per visitor) |
| Anyone | `POST auth/register/` | Sign up as `employee` or `employer` (employers must send `company`) |
| Anyone | `POST auth/login/`, `POST auth/token/refresh/` | Log in, refresh token |
| Logged in | `GET/PATCH auth/me/` | Own account (name, phone) |
| Logged in | `GET jobs/`, `GET jobs/{id}/` | Published jobs. Filters: `?industry=&country=&contract=&search=` |
| Employee | `GET/PATCH employee/profile/` | Profile. Upload `cv` / `passport` as multipart form data |
| Employee | `GET/POST employee/applications/` | My applications / apply (`{"job": id, "cover_note"}`) |
| Employee | `POST employee/applications/{id}/withdraw/` | Withdraw (can apply again later) |
| Employer | `GET/PATCH employer/profile/` | Company profile, `logo` upload |
| Employer | `GET/POST employer/vacancies/` | My vacancies / post one (always starts as `pending`) |
| Admin | `GET admin/stats/` | Dashboard counts |
| Admin | `admin/jobs/` (full CRUD) | Add, edit, publish, close, reject, delete jobs |
| Admin | `admin/employees/`, `.../{id}/suspend/`, `.../{id}/activate/` | Employees |
| Admin | `admin/employers/`, `.../{id}/verify/`, `suspend/`, `activate/` | Employers |
| Admin | `admin/applications/` (list, view, PATCH `status`, `admin_note`) | Applications |
| Admin | `admin/enquiries/` (list, view, PATCH `status`) | Enquiries |

Lists return 20 items per page: `?page=2`. Most lists support `?search=` and `?ordering=`.

## AWS S3 (uploaded files)

Locally, uploads are saved in `backend/media/`. Set `USE_S3=True` to store them in S3:

| Files | Where in the bucket | Who can open them |
|---|---|---|
| CVs, passports | `private/...` | Only through signed links that expire after `AWS_QUERYSTRING_EXPIRE` seconds (default 10 minutes) |
| Company logos | `public/...` | Anyone (normal link) |

Setup, once:

1. **Create the bucket** in the AWS region closest to your users (for example `eu-west-2` London
   or `eu-central-1` Frankfurt). Keep **Object Ownership: Bucket owner enforced** (ACLs disabled).
2. **Block public access:** keep it on, except turn off *"Block public access … through new public
   bucket policies"* and *"… any public bucket policies"* so the logo policy in step 3 can work.
3. **Bucket policy:** only `public/` can be read by anyone:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Sid": "PublicLogos",
       "Effect": "Allow",
       "Principal": "*",
       "Action": "s3:GetObject",
       "Resource": "arn:aws:s3:::YOUR-BUCKET/public/*"
     }]
   }
   ```
4. **IAM user for the API** with only this policy, then create an access key and put it in `.env`:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       { "Effect": "Allow", "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],
         "Resource": "arn:aws:s3:::YOUR-BUCKET/*" },
       { "Effect": "Allow", "Action": "s3:ListBucket", "Resource": "arn:aws:s3:::YOUR-BUCKET" }
     ]
   }
   ```
5. In `.env`: `USE_S3=True`, `AWS_STORAGE_BUCKET_NAME`, `AWS_S3_REGION_NAME`,
   `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`.

Never commit `.env` or the access keys.

## Production (Hostinger VPS)

- Settings: `DJANGO_SETTINGS_MODULE=config.settings.prod` (the default for `wsgi.py` / `asgi.py`).
- `.env`: `DJANGO_DEBUG=False`, real `DJANGO_ALLOWED_HOSTS` (e.g. `api.yourdomain.com`),
  `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` = your site's https address, a hard-to-guess
  `DJANGO_ADMIN_URL`, and the production `POSTGRES_*` values (use a strong password).
- Run: `python manage.py migrate`, `python manage.py collectstatic --noinput`, then
  `gunicorn config.wsgi:application --bind 127.0.0.1:8000 --workers 3` behind Nginx (HTTPS with
  Let's Encrypt) and Cloudflare.
- PostgreSQL must not be reachable from the internet; back it up daily (for example `pg_dump`
  to S3).
- Check the setup with `python manage.py check --deploy`.

## Speed as data grows

Already in place: database indexes on the common job filters, pagination on every list,
`select_related` to avoid extra queries, persistent database connections, and one grouped query
per table for dashboard counts. Next steps when traffic grows: Redis caching, Celery for
background work (emails, exports), and a search engine such as Meilisearch.





In backend/, run docker compose up -d db, then .venv\Scripts\activate, then python manage.py migrate, python manage.py seed_jobs and python manage.py createsuperuser.