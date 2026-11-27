# AI Mantra Website

React 18 + Tailwind CSS 3 + Framer Motion, built with Create React App.

## Getting started

```bash
npm install
cp .env.example .env             # then edit values
npm start                        # http://localhost:3000
npm test                         # smoke tests for every route + forms
npm run build                    # production build in /build
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Landing (hero, about, tech stack, projects, why choose us) |
| `/about`, `/projects`, `/projects/hrms`, `/career`, `/contact` | Main pages |
| `/privacy`, `/terms`, `/cookies` | Legal pages (starter copy — review before launch) |
| `/admin-login`, `/admin` | Admin (triple-tap the footer logo to reach login) |
| `*` | 404 page |

## Configuration

- `src/config.js` — contact details, social links, admin password (all env-overridable).
- `src/axios.js` — API base URL, endpoints and the shared lead-sending helper.
- `public/` — favicon, logo mark/wordmark used by the scroll hero, `_redirects` for SPA hosting.

## Deployment notes

- This is a single-page app: configure the host to rewrite unknown paths to `index.html`
  (`public/_redirects` handles Netlify/Cloudflare Pages; use a rewrite rule on Vercel/Nginx).
- The admin password is checked in the browser, so it is only a UI gate. Protect the
  backend write endpoints (e.g. `POST /career/`) with real authentication.
