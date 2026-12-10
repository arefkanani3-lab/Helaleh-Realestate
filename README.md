# Helaleh Real Estate — helaleh.com

Rebranded from the Genesis Real Estate site. Design and features are unchanged.

## Hosting on Cloudflare (Workers)
Connected to GitHub as the Worker `helaleh-realestate`:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`)
- Secret: `WEB3FORMS_KEY` (free key from web3forms.com) so contact-form leads arrive by email.
- Custom domains: `helaleh.com`, `www.helaleh.com`

`worker/index.js` answers `/api/*` from `functions/_data/site-data.json` and serves the
built site from `dist/public`. To change listings, communities, articles or the WhatsApp
number, edit that JSON and push. The admin panel (`/helaleh-os`) needs the original
Express + Postgres server and is read-only on Cloudflare.

## Contact details
- Phone / WhatsApp: +971 50 203 8457 (`whatsappNumber` in `functions/_data/site-data.json`)
- Instagram: https://www.instagram.com/helaleh.munfort

## Running the full server (optional, e.g. Replit)
Needs `DATABASE_URL` (Postgres). Admin login: `ADMIN_USERNAME` (default `helaleh`) and
`ADMIN_PASSWORD` env vars. Optional: `WEB3FORMS_KEY`, `PROPERTY_WEBHOOK_URL`.

## Listings and currencies
Add properties to `properties` in `functions/_data/site-data.json`:
- Spain: price in euros with `"currency": "EUR"` (area shown in m²)
- Dubai: price in dirhams with `"currency": "AED"` (area shown in sqft; Golden Visa badge from AED 2M)
- `sqft` is always stored in square feet; Spain listings are converted to m² for display.
Visitors can switch prices to EUR / AED / USD. Rates come from the European Central Bank via `/api/fx`
(AED is pegged to USD at 3.6725). When there are no listings, pages show a "Request a Private Shortlist" box.
