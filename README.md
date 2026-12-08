# Helaleh Real Estate — helaleh.com

Rebranded from the Genesis Real Estate site. Design and features are unchanged.

## Hosting on Cloudflare Pages (recommended)
1. Push this folder to a new GitHub repository (e.g. `helaleh-website`).
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → choose the repo.
3. Build settings:
   - Framework preset: None
   - Build command: `npx vite build`
   - Build output directory: `dist/public`
4. Settings → Variables and secrets → add `WEB3FORMS_KEY` (free key from web3forms.com, registered with info@helaleh.com) so contact-form leads arrive by email.
5. Custom domains → add `helaleh.com` and `www.helaleh.com`.

On Cloudflare, the `/api/*` routes are served by `functions/api/[[path]].js` from
`functions/_data/site-data.json`. To change listings, communities, articles or the
WhatsApp number, edit that JSON and push. The admin panel (`/helaleh-os`) needs the
original Express + Postgres server and is read-only on Cloudflare.

## Contact details
- Phone / WhatsApp: +971 50 203 8457 (`whatsappNumber` in `functions/_data/site-data.json`)
- Instagram: https://www.instagram.com/helaleh.munfort

## Running the full server (optional, e.g. Replit)
Needs `DATABASE_URL` (Postgres). Admin login: `ADMIN_USERNAME` (default `helaleh`) and
`ADMIN_PASSWORD` env vars. Optional: `WEB3FORMS_KEY`, `PROPERTY_WEBHOOK_URL`.
