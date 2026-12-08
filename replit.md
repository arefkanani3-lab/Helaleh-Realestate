# Helaleh Real Estate

## Overview
Ultra-luxury real estate web application for "Helaleh Real Estate" targeting UHNWI in the Dubai market. Features a hyper-minimalist design with champagne gold metallic accents following the 60-30-10 color rule.

## Tech Stack
- **Frontend**: React + Vite + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Express.js (Node.js)
- **Routing**: wouter (client-side)
- **Charts**: Recharts (market trends)
- **Icons**: lucide-react + react-icons/si
- **Data Fetching**: @tanstack/react-query

## Design System
- **Primary BG**: #FAFAFA (Pearl White)
- **Text**: #1A1A1A (Deep Onyx Black)
- **Muted**: #8E8E93 (Ash Grey)
- **Accent**: Champagne gold gradient `from-[#F3E5AB] via-[#D4AF37] to-[#AA771C]`
- **Headings Font**: Playfair Display (serif)
- **Body Font**: Inter (sans-serif)

## Pages
- `/` - Homepage (Hero, AI Search, Featured Properties, Communities, CTA)
- `/properties/:slug` - Property Detail (Gallery, Stats Bar, AI Tour, Amenities, Booking Form)
- `/communities/:slug` - Community Guide (Hero, Market Trends Chart, Nearby Amenities, Map)

## API Routes
- `GET /api/properties` - All properties
- `GET /api/properties/featured` - Featured properties only
- `GET /api/properties/:slug` - Single property
- `GET /api/communities` - All communities (detail pages)
- `GET /api/communities/:slug` - Single community detail
- `GET /api/home-communities` - Homepage carousel communities (sorted by displayOrder)
- `POST /api/home-communities` - Create community
- `PUT /api/home-communities/:id` - Update community
- `DELETE /api/home-communities/:id` - Delete community

## Data
- All data stored in-memory (server/storage.ts)
- 3 featured properties: Royal Palm Villa, Sky Penthouse, Azure Beachfront Estate
- 2 full-detail communities: Palm Jumeirah, Dubai Hills Estate
- 6 homepage carousel communities (HomeCommunity type): Palm Jumeirah, Dubai Hills Estate, Downtown Dubai, Emirates Hills, Bluewaters Island, Jumeirah Bay

## Admin Panel (Helaleh OS)
- URL: `/helaleh-os` — username from ADMIN_USERNAME (default "helaleh"), password from ADMIN_PASSWORD env var
- Communities tab: full CRUD, isActive toggle, displayOrder sorting
- Other tabs: VIP Leads, Allocations, Exclusive Properties, Private Journal, Settings

## Recent Changes
- 2026-02-24: Initial MVP build
- 2026-04-13: Dynamicized homepage Prestigious Communities carousel — full CRUD via Helaleh OS admin panel; HomeCommunity model added to schema, storage, and routes; 6 communities seeded on startup
