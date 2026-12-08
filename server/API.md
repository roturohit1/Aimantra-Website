# AiMantra frontend → backend API contract

Base URL: `{host}/mantra`  
Local: `http://127.0.0.1:8000/mantra`

Implemented in `server/api/` and used by `client/src/axios.js`.

---

## 1. Careers

### `GET /mantra/career/`

List active roles. Response is a **JSON array** (not paginated).

```json
[
  {
    "id": 1,
    "designation": "Senior AI/ML Engineer",
    "department": "Engineering",
    "employment_type": "Full-time",
    "work_mode": ["Remote"],
    "location": "Remote / India",
    "salary": "₹25L - ₹40L PA",
    "experience_required": "5+ years",
    "vacancies": 2,
    "description": "...",
    "is_active": true,
    "created_at": "...",
    "updated_at": "..."
  }
]
```

Query: `?all=1` includes inactive roles.

### `POST /mantra/career/`

Create a role (Careers admin form).

**Required:** `designation`  
**Optional:** `department`, `employment_type`, `work_mode` (array), `location`, `salary`, `experience_required`, `vacancies`, `description`, `is_active`

---

## 2. Job applications

### `POST /mantra/jobapplication/`

`multipart/form-data`

| Field | Required | Notes |
|-------|----------|--------|
| `job` | yes | Career id |
| `full_name` | yes | |
| `email` | yes | |
| `phone` | yes | |
| `experience` | no | |
| `cover_letter` | no | |
| `resume` | yes | `.pdf` / `.doc` / `.docx` |

### `POST /mantra/careers/apply/`

General application from the Careers page ("Don't see your role?").
`multipart/form-data`. The resume is validated and **emailed** to
`CAREERS_EMAIL_TO` as an attachment; it is never written to `media/`.
A record without the resume is saved as a `ContactLead` with `type: "careers"`.

| Field | Required | Notes |
|-------|----------|--------|
| `full_name` | yes | |
| `email` | yes | |
| `phone` | yes | 7–20 digits, `+ ( ) - .` and spaces |
| `position` | yes | |
| `experience` | yes | |
| `portfolio_url` | no | Full URL |
| `introduction` | yes | 30–2000 characters |
| `resume` | yes | `.pdf` / `.doc` / `.docx`, max 5 MB, content checked |
| `consent` | yes | `true` |

Responses: `201 {"status": "received"}` · `400` field errors ·
`429` rate limited · `502 {"code": "send_failed"}` ·
`503 {"code": "not_configured"}` when email isn't set up.

---

## 3. Contact / newsletter leads

### `POST /mantra/contact/`

`application/json`

```json
{
  "type": "contact",
  "name": "Jane Smith",
  "email": "jane@company.com",
  "company": "Acme Corp",
  "source": "search",
  "message": "…"
}
```

**Required:** `name`, `email`, `message`  
**Optional:** `type` (default `contact`), `company`, `source` (`search` \| `social` \| `referral` \| `other`)

Newsletter uses the same endpoint with `type: "newsletter"`.

---

## 4. Health

### `GET /mantra/health/`

```json
{ "status": "ok", "service": "aimantra-api" }
```

---

## Admin

Browse / edit data at `/admin/` after `python manage.py createsuperuser`.
