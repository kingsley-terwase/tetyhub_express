# What changed (round 4 — polish)

* Checkout shipping now uses the generic `POST /cart/shipping-rates` (single call).
* Header: Categories dropdown closes on any outside click / Esc (the click-away listener had no ref target). Sellers and admins see **Dashboard** (and Log out) only — no "My account"; `/account` is customer-only.
* Toasts auto-dismiss after 8s (10s for errors) and pause on hover; the `duration` option was previously ignored.
* New slim header + footer (`layouts/FocusLayout`) for cart, checkout, order confirmation and order tracking — logo, Cart → Checkout → Confirmation steps, secure badge, help, account, cart.
* App loader: real TetyHub wordmark (same file as the homepage header) over a translucent, blurred backdrop; the old "T" mark loader and the duplicate loader files were removed.

# What changed (round 3 — launch integration)

* **API layer**: `src/services/api/*` (one module per domain, body encoding mirrors Postman) + `src/Hooks/api` (React Query wrappers). Every endpoint with a URL in the collection is wired — see `docs/API_COVERAGE.md`.
* **New / rebuilt screens**: Orders (customer, seller, admin) with details, timeline, returns and reviews · Notifications (bell + page + inbox) · Profile, address book, devices, activity · Checkout with saved addresses and live courier quotes · Track order / Order confirmed on real data · Store page · Plan & billing · Seller verification (KYC) · Store settings · Admin support desk, activity log, countries, overview · Google sign-in callback · service bookmarks.
* **Consistency**: one `FormModal` / `ConfirmActionModal`, plus `SelectInput`, `SwitchField`, `ImageField`, `Pager`, `InfoList`; shared status colours (`lib/statusTone.js`) and formatters (`lib/format.js`).
* **No fake data in production**: modules without endpoints show a "Coming soon" page (`routes/gate.jsx`) and are hidden from navigation.
* Bug fixes found along the way are listed in `docs/API_COVERAGE.md`.

# What changed (round 2)

* **Brand**: real TetyHub logos everywhere; colours sampled from the logo (blue `#0F4CA7`, orange `#F7941D`); font **Nunito**; all old BMG assets removed.
* **Home page** rebuilt like a live marketplace: header with scoped search, hero carousel, category rail, quick tiles, flash sales with countdown, product shelves, services band, category grids, endless product grid — products from the real API.
* **Services** (list + detail), **Sell**, **How it works**, **About**, **FAQ**, **Policies**, **Auth** screens redesigned with a shared animated hero.
* **Support chat** floating on every page; **navigation always lands at the top** (ScrollToTop).
* **No city limits**: Abuja/Lagos launch language removed; 12 service categories.
* **File size**: every component split into folders; `npm run check:length` guards the 150-line limit.
