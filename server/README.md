# AiMantra website API (Django REST Framework)

Backend for the AiMantra marketing site. Serves careers, job applications, and contact leads under the `/mantra/` prefix expected by `client/src/axios.js`.

## Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/mantra/health/` | Health check |
| GET | `/mantra/career/` | List active roles (JSON array) |
| POST | `/mantra/career/` | Create a role (admin form) |
| POST | `/mantra/jobapplication/` | Submit application (`multipart/form-data`) |
| POST | `/mantra/careers/apply/` | General Careers application, emailed with resume |
| POST | `/mantra/contact/` | Contact / newsletter lead (JSON) |
| — | `/admin/` | Django admin |

## Quick start

```bash
cd server
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
# source .venv/bin/activate

pip install -r requirements.txt
copy .env.example .env   # or: cp .env.example .env

python manage.py migrate
python manage.py seed_careers
python manage.py seed_cms
python manage.py createsuperuser
python manage.py runserver 8000
```

Portal login uses this Django user (React `/admin-login` → `POST /mantra/auth/login/`).

Dev seed user (if created by setup): username `admin` / password `admin123`.

API base for local frontend:

```
http://127.0.0.1:8000/mantra
```

In `client/.env` (or `.env.local`), set:

```
REACT_APP_API_BASE_URL=http://127.0.0.1:8000/mantra
REACT_APP_CONTACT_ENDPOINT=http://127.0.0.1:8000/mantra/contact/
```

## Job application fields

`multipart/form-data` with:

- `job` (career id)
- `full_name`, `email`, `phone`
- `experience`, `cover_letter` (optional)
- `resume` (PDF / DOC / DOCX)

## Careers applications by email

`POST /mantra/careers/apply/` emails each application to `CAREERS_EMAIL_TO`
with the resume attached (PDF/DOC/DOCX, 5 MB max). Set these in `server/.env`:

```
CAREERS_EMAIL_TO=careers@yourdomain.com
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=587
EMAIL_HOST_USER=...
EMAIL_HOST_PASSWORD=...
EMAIL_USE_TLS=True
DEFAULT_FROM_EMAIL=website@yourdomain.com
```

Until they are set, the endpoint returns 503 and the Careers page tells the
visitor to email their CV instead. For local testing without sending mail, set
`EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend`.

## Notes

- SQLite is the default database (`db.sqlite3`).
- Uploaded resumes land in `server/media/resumes/`.
- CORS is open in `DEBUG` so local React / Next and tunnels work.
