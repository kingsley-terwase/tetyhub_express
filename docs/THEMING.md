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

## Data: real API vs mock

| Area | Source |
| ---- | ------ |
| Home page products, featured, categories | **Real**: `GET /products`, `/products/featured`, `/categories` via `Hooks/marketplace.js` — each slice falls back to mock data if the call fails or returns nothing |
| Cart, product listing/details, auth, admin, vendor products & services CRUD, vendor listing counts | **Real** (existing hooks in `src/Hooks`) |
| Public services listing | **Mock** — `src/mocks/marketplace/services.js` (no public services endpoint exists yet) |
| Vendor wallet, bookings, disputes, verification, earnings | **Mock** — `src/mocks/vendor.js` via `src/services/vendorApi.js` (flip `USE_MOCKS` in `platform.js` when endpoints exist) |
| Support chat | Scripted assistant — `src/components/support/ChatWidget/data.js` |
