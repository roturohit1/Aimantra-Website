# AiMantra website

Monorepo layout:

| Folder | Stack | Role |
|--------|--------|------|
| `client/` | React (Create React App) | Marketing site |
| `server/` | Django REST Framework | Careers, applications, contact API |

## Frontend

```bash
cd client
npm install
npm start
```

Runs at http://localhost:3000. API defaults to `http://127.0.0.1:8000/mantra` (see `client/src/axios.js` and `client/.env.example`).

## Backend

```bash
cd server
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_careers
python manage.py runserver 8000
```

Details: [server/README.md](server/README.md).

## From repo root

```bash
npm run client    # start React
npm run server    # start Django on :8000
npm run server:seed
```

## Admin portal

1. Create a Django user: `cd server && python manage.py createsuperuser`  
   (or use seeded `admin` / `admin123` if present)
2. Open http://localhost:3000/admin-login
3. Manage careers, applications, leads, projects, services, site settings and content blocks

Write APIs require `Authorization: Token …` from login.

## Marketing media & content

Image, video, preview, and copy requirements for every section that shows product data on the site:

→ **[client/MARKETING-ASSETS.md](client/MARKETING-ASSETS.md)**

## Deploy notes

- Production Vercel branch: **`main`**. Root `vercel.json` builds the CRA app from `client/` (`npm run build --prefix client` → `client/build`).
- Alternate: set the Vercel project **Root Directory** to `client` and use `client/vercel.json`.
- Point production `REACT_APP_API_BASE_URL` at your Django host, ending with `/mantra`.
- Deploy: from repo root, `npx vercel --prod` (after `npm install --prefix client` works locally).
