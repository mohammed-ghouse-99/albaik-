# AL BAIK Hyderabad by OHAD Group — Website

Flagship, responsive restaurant website and WhatsApp ordering experience for **AL BAIK Hyderabad by OHAD Group** (Moin Bagh, Hyderabad, Telangana).

Built to stay lightweight, fast, and commercially practical: **no customer login, no payment gateways, no unnecessary cloud databases or APIs.**

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (brand crimson `#B91C1C`, deep red `#7F1D1D`, golden yellow `#F5B921`, warm cream `#FFF8ED`, soft beige `#F5E8D5`, charcoal `#171717`)
- **Typography:** Anton, Barlow Condensed, Plus Jakarta Sans (via `next/font/google`)
- **Icons & Motion:** `lucide-react`, `motion`
- **State:** Zustand with `localStorage` cart persistence (`albaik-by-ohad-cart-v1`)
- **Tests:** Vitest (`pricing`, `whatsapp`, and `menu` integrity suites)

## Project Structure

```text
albaik-by-ohad/
├── public/
│   ├── branding/albaik-logo.jpg     # Official restaurant logo
│   └── food/                        # Optimised editorial food photography
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Fonts, SEO metadata, JSON-LD, shell
│   │   ├── page.tsx                 # Flagship landing page + menu
│   │   ├── menu/page.tsx            # Dedicated digital menu route
│   │   ├── globals.css              # Design tokens & Arabian pattern CSS
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── cart/CartDrawer.tsx      # Side/mobile drawer + WhatsApp checkout
│   │   ├── layout/                  # Header, Footer, Floating WhatsApp
│   │   ├── menu/                    # MenuSection, MenuItemCard, MenuPageClient
│   │   ├── sections/                # Hero, Quick Strip, Categories, Showcases, Offers, About, Family Dining, Platforms, Visit, Instagram
│   │   └── ui/BrandMark.tsx
│   ├── config/restaurant.ts         # Central business configuration
│   ├── data/
│   │   ├── menu.ts                  # Editable menu catalogue (INR prices & variants)
│   │   └── offers.ts                # Optional verified offers
│   ├── lib/
│   │   ├── pricing.ts               # INR formatting & cart calculations
│   │   ├── whatsapp.ts              # Message templates & encoded wa.me URLs
│   │   └── utils.ts
│   ├── store/cart-store.ts          # Persisted Zustand cart store
│   └── types/menu.ts
├── tests/                           # Vitest unit tests
├── OWNER_VERIFICATION_CHECKLIST.md  # Items pending owner sign-off
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` (and `/menu` for the dedicated menu page).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint
- `npm test` — Run Vitest unit tests

## Updating Business Info, Prices, or Offers

- **Phone, WhatsApp, Maps, Instagram, Swiggy/Zomato URLs, opening hours:** edit `src/config/restaurant.ts`.
- **Menu items, variants, availability, and prices:** edit `src/data/menu.ts` (whole Indian Rupees). No UI changes required.
- **Verified promotional offers:** edit `src/data/offers.ts`. Leave empty when no verified deals are active.

## Deploying to Vercel

1. Push the `albaik-by-ohad/` folder (or set **Root Directory** to `albaik-by-ohad` in Vercel project settings).
2. Add optional environment variable `NEXT_PUBLIC_SITE_URL` once your production domain is confirmed (enables canonical URLs and `sitemap.xml`).
3. Deploy — the site is static-friendly and requires zero backend services or secrets.

## Optional Future Modules

- **Local Billing Application:** Keep completely separate from this public website (e.g., local SQLite desktop/private-network app reusing `src/data/menu.ts`).
- **TVS Electronics PT 262 PLUS ECR:** Investigate official manufacturer Windows drivers/SDK and USB/RS232 docs before attempting any hardware adapter. Do not send undocumented commands or modify machine data without a backup.

## Pending Owner Verification

See [OWNER_VERIFICATION_CHECKLIST.md](./OWNER_VERIFICATION_CHECKLIST.md) for every item intentionally left configurable or unpublished pending confirmation.
