# TetyHub theming — change the look in one place

Everything visual is driven by **`src/config/brand/`**.

| I want to change…            | Edit this                                                      |
| ---------------------------- | -------------------------------------------------------------- |
| Brand blue / orange / status colours | `src/config/brand/palette.js` → `colors` (50–900 scales are derived) |
| Page, card, border and text greys (light & dark) | `src/config/brand/palette.js` → `surfaces` |
| Fonts (currently **Nunito**) | `src/config/brand/fonts.js` — change the Google Font name; it is loaded automatically |
| Corner roundness             | `src/config/brand/shape.js` → `shape.radius`                   |
| Business name, tagline, support email/WhatsApp, socials | `src/config/brand/identity.js` |
| Logos                        | `public/tetyhub-wordmark.png`, `tetyhub-wordmark-light.png` (for dark backgrounds), `tetyhub-logo.png` (icon) |
| Hero slides on the home page | `src/pages/public/HomePage/sections/HeroSection/slides.js`     |
| Animations                   | `src/styles/motion.css` (keyframes + utility classes `th-*`)   |

## How it flows

```
config/brand/*  ──►  lib/theme/*  ──►  MUI theme (themes/dashboard/*)
      │                  └──►  useColor() / palette / typefaces / radius / gradients  (every page)
      └──►  config/applyBrand.js  ──►  CSS variables --th-*  +  Google Fonts <link>
```

Rules for new code
* Colours: `const { bg, fg, border, main } = useColor()` or `palette.*` — never raw hex.
* Fonts: `typefaces.display` (headings) / `typefaces.body`. Corners: `radius[n]`. Shadows: `shadowColors[theme]`.
* Reusable UI: `@/components/brand` (Logo, Container, SectionHeading, Reveal), `@/components/market`
  (ProductCard, ServiceCard, Rail, SectionBar, Countdown, SmartImage), `@/components/marketing`
  (PageHero, StepCards, CtaBand, FaqList, EarningsCalculator), `@/components/dashboard` (Panel, StatCard, DataTable…).

## Code-size rule: max 150 lines per file

`npm run check:length` lists any file over the limit. Split by extracting a section into its own folder
(`Page/Section/index.jsx`) or a logic hook (`useThing.js`) — the same convention used across the project.

## Business rules: `src/config/platform.js`

Commission %, buyer fee, ₦ booking cap, escrow auto-release, payout delay, cancellation and dispute windows,
strike limits, service categories (not limited to any city), 90-day targets, and feature switches.

## Data: real API vs sample

`VITE_USE_SAMPLE_DATA=false` (default) shows only real API data. Set it to `true` for demos.

| Area | Source |
| ---- | ------ |
| Home, category and product pages, search, cart, wishlist, reviews | Real (`/categories`, `/products*`, `/product/:id`, `/cart/*`, `/wishlist/*`, `/products/:id/reviews`) |
| Services list, detail, booking | Real (`/services`, `/service/view/:id`, `/service/book`, `/services/:id/reviews`) — response field names are mapped defensively in `src/lib/services.js` |
| Support page | Real (`/support-tickets*`) |
| Vendor overview, bookings, transactions | Real (`/vendor/dashboard/*`, `/vendor/bookings*`, `/vendor/transactions`) via `src/services/vendorApi.js` + `src/lib/vendorAdapters.js` |
| Still static / not yet connected | Vendor orders page, admin overview + several admin directories, account page tabs — see README notes |
