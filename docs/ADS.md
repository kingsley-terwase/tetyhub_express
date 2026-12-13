# Ads & Campaigns

Banner ads, the landing-page popup, a seller booking flow and a super-admin console, all running on **demo data** (no API) until the backend is ready.

## Where things are

| What | Where |
|---|---|
| Demo "backend" (localStorage, synced across tabs) | `src/services/ads/store.js`, seed in `seed.js` |
| **The only seam to swap for the API** | `src/Hooks/ads.js` |
| Placements catalogue, prices, formats | `src/services/ads/placements.js` |
| Pricing maths (days × rate, discount, VAT) | `src/services/ads/pricing.js` |
| Ad drawing (all formats, 7 themes, 8 illustrations) | `src/components/ads/AdCreative`, `src/styles/ads.css` |
| Drop-in banner for any page | `<AdSlot placement="home-billboard" />` |
| Landing popup | `components/ads/CampaignModal/` (mounted in `HomePage`) |
| Campaign builder (seller + admin) | `components/ads/CampaignWizard/` |
| Seller screens | `pages/dashboard/SellerDashboard/AdvertisingPage/` → `/dashboard/seller/advertising` |
| Admin screens | `pages/dashboard/AdminDashboard/AdsAdminPage/` → `/dashboard/admin/ads` |
| Live-camera KYC | `components/dashboard/LiveCapture/` |

Placements in use: popup (home), header strip (all pages), home below-hero / mid-page / lower, category top / in-grid / sidebar, product beside buy box, services top, books top, cart, seller dashboard (TetyHub-only).

## Connecting the API

Components never touch the store directly; they call hooks in `src/Hooks/ads.js`. Replace each hook body with `useApiQuery` / `useApiMutation` returning the same shapes and no component changes are needed.

| Hook | Suggested endpoint |
|---|---|
| `useAdCampaigns` / `useMyCampaigns` / `useAdCampaign(id)` | `GET /ads/campaigns` (admin: all, seller: `?mine=1`), `GET /ads/campaigns/:id` |
| `useSlotCampaigns(placementId)` (public, cache it) | `GET /ads/serve?placement=home-modal` → live campaigns for that spot |
| `useAdPlacements`, `useAdSettings` | `GET /ads/placements`, `GET /ads/settings` |
| `createCampaign` | `POST /ads/campaigns` (+ Paystack reference) |
| `resubmit`, `updateCampaign` | `PATCH /ads/campaigns/:id` |
| `setApproval` (admin) | `POST /ads/campaigns/:id/approve` · `/reject {reason}` |
| `togglePause`, `cancelCampaign` | `POST /ads/campaigns/:id/pause` · `/resume` · `/cancel` (refund unreviewed to credits) |
| `track(id, "impression"\|"click")` | `POST /ads/track` (batch + dedupe server-side) |
| `useAdCredits`, `useAdPayments`, `topUp` | `GET /ads/credits`, `GET /ads/payments`, `POST /ads/credits/topup` |
| `updatePlacement`, `updateSettings` (admin) | `PATCH /ads/placements/:id`, `PATCH /ads/settings` |

Campaign shape: `{ id, vendorId|null, house, advertiser{name,initials}, name, placements[], creative{theme,motif,image,badge,headline,body,cta,price,code,countdown,href}, startsAt, endsAt, approval: draft|pending|approved|rejected, paused, rejectReason, paid, stats{impressions,clicks}, daily[{d,i,c}], history[] }`. Display status (live / scheduled / ended…) is derived in `services/ads/status.js`; keep that on the client or move it to the API.

When wiring up: remove the `$me` sentinel (use the authenticated user), replace `PayModal` with the real Paystack flow, and upload `creative.image` to your file storage instead of keeping a data URL.

## Demo tips

- **Reset**: Admin → Ads & campaigns → Settings → *Reset demo data*.
- **Two windows**: open admin and seller side by side. Approving in one updates the other (storage events).
- **Popup frequency** is an admin setting. Default is every page load, which suits demos; use *Once a day* for production.
- The "Slim Tea" campaign is deliberately rejected to show the policy check and the resubmit flow.
- Cards for Paystack: the demo checkout is pre-filled and never charges.

## KYC live capture

`LiveCapture` replaces the upload field for ID photo, selfie and proof of address. It uses `getUserMedia` (needs https or localhost), has no file picker, and returns the same JPEG data URL the API already accepted. Camera denied or missing shows a clear message, not an upload fallback. This is capture-only; it does **not** detect liveness (see below).
