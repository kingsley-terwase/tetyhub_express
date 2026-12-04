# API coverage

Generated from `TETYHUB_postman_collection.json` (126 requests) against the code. Every request that has a URL is wired; the 9 blank-URL placeholders are listed at the bottom.

**Conventions** — all new calls go through `src/services/api/*` (one module per domain) and mirror the body encoding Postman uses (`urlencoded` vs JSON). Reads/writes in the UI use `src/Hooks/api` (React Query: caching, toasts, invalidation).

## Wired endpoints

| Area | Request | Endpoint | Where it is used |
|---|---|---|---|
| ADMIN PERMISSIONS | read | `GET /admin/permissions/:n` | `Hooks/admin_permissions.js` |
| ADMIN PERMISSIONS | assign | `PUT /admin/permissions/assign/:n` | `Hooks/admin_permissions.js` |
| ADMIN ROLES/Admin | create | `POST /admin/admin-type/create` | `Hooks/admin_roles.js` |
| ADMIN ROLES/Admin | update | `PATCH /admin/admin-type/update/:n` | `Hooks/admin_roles.js` |
| ADMIN ROLES/Admin | id | `GET /admin/admin-type/view/:n` | `Hooks/admin_roles.js` |
| ADMIN ROLES/Admin | read | `GET /admin/admin-types` | `Hooks/admin_roles.js` |
| ADMINS | resend invite | `POST /admin/admin/:n/invitation/resend` | `services/api/admin.js` |
| ADMINS | invite | `POST /admin/admin/create` | `Hooks/admins/useCreateAdmin.js` |
| ADMINS | update | `PATCH /admin/admin/update/:n` | `Hooks/admins/useUpdateAdmin.js` |
| ADMINS | id | `GET /admin/admin/view/:n` | `Hooks/admins/useAdminDetail.js` |
| ADMINS | read | `GET /admin/admins` | `Hooks/admins/useAdmins.js` |
| ADMINS | accept | `POST /auth/admin-invitations/accept` | `Hooks/admins/useAcceptInvitation.js` |
| AUTHENTICATION | google auth | `GET /auth/google` | `pages/public/Auth/LoginPage/GoogleBtn (+ /auth/google/callback landing page)` |
| AUTHENTICATION | reset password | `POST /auth/password-reset/confirm` | `Hooks/auth/useResetPassword.js` |
| AUTHENTICATION | forgot password | `POST /auth/password-reset/request` | `Hooks/auth/useForgotPassword.js` |
| AUTHENTICATION | refresh session | `POST /auth/refresh-session` | `Utils/AxiosInstance.js` |
| AUTHENTICATION | resend verification email | `POST /auth/resend-verification` | `Hooks/auth/postAuthResend.js` |
| AUTHENTICATION | terminate session | `POST /auth/sessions/revoke/:id` | `services/api/account.js` |
| AUTHENTICATION | signin | `POST /auth/signin` | `Utils/AxiosInstance.js` |
| AUTHENTICATION | signout | `POST /auth/signout` | `Hooks/auth/useLogout.js` |
| AUTHENTICATION | signup | `POST /auth/signup` | `Hooks/auth/useSignup.js` |
| AUTHENTICATION | sessions | `GET /auth/user/sessions` | `services/api/account.js` |
| AUTHENTICATION | verify email | `GET /auth/verify-email` | `Hooks/auth/useVerifyEmail.js` |
| BOOKMARK | read | `GET /service-bookmarks` | `services/api/engagement.js` |
| BOOKMARK | add | `POST /services/:n/bookmark` | `services/api/engagement.js` |
| BOOKMARK | remove | `DELETE /services/bookmarks/:n/remove` | `services/api/engagement.js` |
| CATEGORIES/Admin | read | `GET /admin/categories` | `Hooks/categories/useCategories.js` |
| CATEGORIES/Admin | create | `POST /admin/category/create` | `Hooks/categories/useCreateCategory.js` |
| CATEGORIES/Admin | update | `PATCH /admin/category/update/:n` | `Hooks/categories/useUpdateCategory.js` |
| CATEGORIES/Admin | id | `GET /admin/category/view/:n` | `Hooks/categories/useCategoryDetail.js` |
| CATEGORIES/Web | read | `GET /categories` | `layouts/PublicLayout/Header/SearchBar.jsx` |
| CHILDCATEGORIES/Admin | read | `GET /admin/childcategories` | `Hooks/child_categories/toFormDataGroup.js` |
| CHILDCATEGORIES/Admin | create | `POST /admin/childcategory/create` | `Hooks/child_categories/useCreateChildCategory.js` |
| CHILDCATEGORIES/Admin | update | `PATCH /admin/childcategory/update/:n` | `Hooks/child_categories/useUpdateChildCategory.js` |
| CHILDCATEGORIES/Admin | id | `GET /admin/childcategory/view/:n` | `Hooks/child_categories/toFormDataGroup.js` |
| CHILDCATEGORIES/Web | read | `GET /childcategories` | `Hooks/child_categories/toFormDataGroup.js` |
| COUNTRIES | create | `POST /admin/countries/create` | `services/api/admin.js` |
| CURRENCY/Admin | read | `GET /admin/currencies` | `Hooks/currencies/getAdminCurrencies.js` |
| CURRENCY/Admin | create | `POST /admin/currency/create` | `Hooks/currencies/useCreateCurrency.js` |
| CURRENCY/Admin | update | `PATCH /admin/currency/update/:n` | `Hooks/currencies/useUpdateCurrency.js` |
| CURRENCY/Admin | id | `GET /admin/currency/view/:n` | `Hooks/currencies/getAdminCurrencies.js` |
| CURRENCY/Web | read | `GET /currencies` | `Hooks/currencies/toFormDataGroup.js` |
| KYC | address | `POST /vendor/kyc/address` | `services/api/vendor.js` |
| KYC | identity | `POST /vendor/kyc/identity` | `services/api/vendor.js` |
| LOGS/Admin | read | `GET /admin/logs` | `services/api/admin.js` |
| LOGS/Admin | view | `GET /admin/logs/:n` | `services/api/admin.js` |
| LOGS/User | read | `GET /activity-logs` | `services/api/account.js` |
| LOGS/User | view | `GET /activity-logs/:n` | `services/api/account.js` |
| NOTIFICATIONS | read | `GET /notifications` | `services/api/notifications.js` |
| NOTIFICATIONS | id | `GET /notifications/:n` | `services/api/notifications.js` |
| NOTIFICATIONS | mark as read | `PATCH /notifications/:n/read` | `services/api/notifications.js` |
| NOTIFICATIONS | mark all read | `PATCH /notifications/mark-all-read` | `services/api/notifications.js` |
| NOTIFICATIONS | unread count | `GET /notifications/unread-count` | `services/api/notifications.js` |
| ORDERS/Admin | read | `GET /admin/orders` | `services/api/orders.js` |
| ORDERS/Admin | view | `GET /admin/orders/:n` | `services/api/orders.js` |
| ORDERS/Vendor | view | `GET /vendor/orders/:n` | `services/api/orders.js` |
| ORDERS/Web | read | `GET /orders` | `services/api/orders.js` |
| ORDERS/Web | view | `GET /orders/view/:n` | `services/api/orders.js` |
| PRODUCTS/Vendor | id | `GET /vendor/product/:n` | `Hooks/products/useProductDetail.js` |
| PRODUCTS/Vendor | create | `POST /vendor/product/create` | `Hooks/products/useCreateProduct.js` |
| PRODUCTS/Vendor | read | `GET /vendor/products` | `Hooks/vendor.js` |
| PRODUCTS/Vendor | shipping categories | `GET /vendor/shipping-categories` | `services/api/shipping.js` |
| PRODUCTS/Web | checkout | `POST /cart/checkout` | `Hooks/cart/useCart.js` |
| PRODUCTS/Web | view cart | `GET /cart/items` | `Hooks/cart/useCart.js` |
| PRODUCTS/Web | add to cart | `POST /cart/items/add` | `Hooks/cart/useCart.js` |
| PRODUCTS/Web | remove from cart | `DELETE /cart/items/remove/:id` | `Hooks/cart/useCart.js` |
| PRODUCTS/Web | update cart | `PATCH /cart/items/update` | `Hooks/cart/useCart.js` |
| PRODUCTS/Web | checkout preview | `GET /cart/preview-checkout` | `services/api/shipping.js` |
| PRODUCTS/Web | shipping rates | `POST /cart/shipping-rates` | `services/api/shipping.js → pages/public/CheckoutPage/useCheckoutDelivery.js (single call, one package per seller)` |
| PRODUCTS/Web | shipping rates | `POST /cart/shipping-rates/:n` | `services/api/shipping.js` |
| PRODUCTS/Web | read | `GET /products` | `Hooks/marketplace.js` |
| PRODUCTS/Web | featured products | `GET /products/featured` | `Hooks/marketplace.js` |
| PRODUCTS/Web | related products | `GET /products/related/:n` | `Hooks/public_products/useRelatedProducts.js` |
| PRODUCTS/Web | search | `GET /products/search` | `Hooks/catalog.js` |
| PRODUCTS/Web | filters | `GET /products/search` | `Hooks/catalog.js` |
| PROFILE | read | `GET /profile` | `services/api/account.js` |
| PROFILE | update | `PATCH /profile/update` | `services/api/account.js` |
| RETURNS/Web | create | `POST /orders/:n/return` | `services/api/orders.js` |
| RETURNS/Web | read | `GET /returns` | `services/api/orders.js` |
| RETURNS/Web | view | `GET /returns/:n` | `services/api/orders.js` |
| REVIEW & RATING | product | `POST /reviews/product/:id/create` | `services/api/engagement.js` |
| REVIEW & RATING | service | `POST /reviews/service/:id/create` | `services/api/engagement.js` |
| SERVICES/Vendor | create | `POST /vendor/service/create` | `Hooks/services.js` |
| SERVICES/Vendor | update | `PATCH /vendor/service/update/:n` | `Hooks/services.js` |
| SERVICES/Vendor | id | `GET /vendor/service/view/:n` | `Hooks/services.js` |
| SERVICES/Vendor | read | `GET /vendor/services` | `Hooks/vendor.js` |
| SERVICES/Web | book | `POST /service/book` | `Hooks/bookings.js` |
| SERVICES/Web | id | `GET /service/view/:n` | `Hooks/publicServices.js` |
| SERVICES/Web | read | `GET /services` | `layouts/PublicLayout/Header/SearchBar.jsx` |
| SETTINGS/Vendor | update | `PATCH /vendor/settings/update` | `services/api/vendor.js` |
| SETTINGS/Web | id | `GET /vendor/:n` | `services/vendorApi.js` |
| SHIPPING ADDRESS | create | `POST /address/create` | `services/api/account.js` |
| SHIPPING ADDRESS | delete | `DELETE /address/delete/:n` | `services/api/account.js` |
| SHIPPING ADDRESS | update | `PATCH /address/update/:n` | `services/api/account.js` |
| SHIPPING ADDRESS | read | `GET /addresses` | `services/api/account.js` |
| SUBCATEGORIES/Admin | read | `GET /admin/subcategories` | `Hooks/sub_categories/toFormDataGroup.js` |
| SUBCATEGORIES/Admin | create | `POST /admin/subcategory/create` | `Hooks/sub_categories/useCreateSubcategory.js` |
| SUBCATEGORIES/Admin | update | `PATCH /admin/subcategory/update/:n` | `Hooks/sub_categories/useUpdateSubcategory.js` |
| SUBCATEGORIES/Admin | id | `GET /admin/subcategory/view/:n` | `Hooks/sub_categories/toFormDataGroup.js` |
| SUBCATEGORIES/Web | read | `GET /subcategories` | `Hooks/catalog.js` |
| SUBSCRIPTION/Vendor | cancel | `POST /vendor/subscriptions/cancel` | `services/api/vendor.js` |
| SUBSCRIPTION/Vendor | initiate payment | `POST /vendor/subscriptions/checkout` | `services/api/vendor.js` |
| SUBSCRIPTION/Vendor | current plan | `GET /vendor/subscriptions/me` | `services/api/vendor.js` |
| SUBSCRIPTION/Vendor | start trial | `POST /vendor/subscriptions/trial` | `services/api/vendor.js` |
| SUPPORT/Admin | read | `GET /admin/support-tickets` | `services/api/admin.js` |
| SUPPORT/Admin | reply | `PATCH /admin/support-tickets/:n/reply` | `services/api/admin.js` |
| SUPPORT/Admin | transfer request | `POST /admin/support-tickets/:n/transfer` | `services/api/admin.js` |
| SUPPORT/Admin | transfer accept/decline | `PATCH /admin/support-tickets/:n/transfer/decision` | `services/api/admin.js` |
| SUPPORT/Admin | support agents | `GET /admin/support-tickets/agents` | `services/api/admin.js` |
| SUPPORT/Web | read | `GET /support-tickets` | `Hooks/supportTickets.js` |
| SUPPORT/Web | id | `GET /support-tickets/:n` | `services/api/admin.js` |
| SUPPORT/Web | ticket messages | `GET /support-tickets/:n/messages` | `Hooks/supportTickets.js` |
| SUPPORT/Web | reply | `PATCH /support-tickets/:n/reply` | `Hooks/supportTickets.js` |
| SUPPORT/Web | create | `POST /support-tickets/create` | `Hooks/supportTickets.js` |
| WISHLIST | read | `GET /wishlist/items` | `Hooks/wishlist.js` |
| WISHLIST | remove | `DELETE /wishlist/items/:n/remove` | `Hooks/wishlist.js` |
| WISHLIST | add | `POST /wishlist/items/add/:n` | `Hooks/wishlist.js` |

## Fixed in existing code

- `GET /auth/sessions` → **`/auth/user/sessions`** (sessions list never loaded).
- `GET /child-subcategories` → **`/childcategories`** (public child categories).
- Reviews were posting to `/products/:id/reviews`; now **`/reviews/{product|service}/:id/create`** (urlencoded `rating`, `comment`).
- `extractList` ignored the `rows` envelope used by `/support-tickets`, `/admin/support-tickets`, `/admin/admins`, `/returns`… — lists rendered empty.
- Support messages: API sends `role`, `firstname`, `lastname`, `attachment`, `is_internal`; the hook expected `is_staff`/`sender_type` (staff replies showed as the customer). Internal notes are now hidden from customers. Create/reply now urlencoded.
- Checkout: fake client-side promo code (`WELCOME10`) changed `expected_total` so it could never match the server; removed. Date/time "schedule" step (service-booking leftover) replaced with courier quotes; `shipping_quote_ids` sent to preview and checkout.
- Account page showed a hard-coded user, its Logout did not sign out, and `/account`, `/checkout`, `/track-order` had no auth guard.
- Order confirmed / Track order fell back to a fake order (`TH-482913`, "SparkleCo"); both now load the real order.
- `console.log` of the sign-in response and sessions (contained the password hash) removed.
- Login now returns to the page that sent the user to `/login`.

## Assumptions to confirm with the backend (quick tests before launch)

1. **`shipping_quote_ids` on `POST /cart/checkout`** — Postman’s checkout body has no such field, but the preview endpoint needs it to price shipping. We send it (comma-separated) only when the buyer chose quotes. If the API rejects unknown fields, remove it in `useCheckoutPageContactComplete.js`.
2. **`GET /vendor/orders`** (seller order list) — URL is blank in Postman; assumed. Seller detail uses the documented `/vendor/orders/:id`.
3. **Return request body** — Postman has no body; fields inferred from the response: `reason, description, return_type, reason_type, items[{order_item_id, quantity, condition}]`. Reason/condition/type option values (`damaged`, `defective`, `wrong_item`, `not_as_described`, `used`, `replacement`) are guesses beyond the documented `change_of_mind`, `good`, `refund`.
4. **KYC enums** — only `NIN` (id_type) and `PP` (doc_type) appear in Postman. Other options in the dropdowns (`DL`, `VC`, `UB`, `BS`, `TA`) and the country list are guesses; wrong values will show the API’s validation message. There is **no KYC status endpoint**, so “Under review” is remembered per browser.
5. **Google sign-in** — the backend must redirect to `/auth/google/callback` (optionally with `?csrfToken=`); the page then calls `GET /profile` to restore the session.
6. **Admin ticket thread** uses `GET /support-tickets/:id` (no admin “view” request exists). Make sure admins may call it.
7. **Store page** `GET /vendor/:id` has no saved response; the page reads `store_name, description, social links, products[], services[]` defensively.
8. **Subscription** — `renewalMode` values: `automatic` (documented) and `manual` (guess). “Downgrade” has no URL; cancelling at period end is the supported path.

## Not integrable yet (blank URL in Postman)

`PRODUCTS/Vendor update (GET)`, `ADMINS invite`, `TRANSACTIONS read`, `TRANSACTIONS view`, `SUBSCRIPTION/Vendor downgrade`, `SUBSCRIPTION/Admin read`, `SUBSCRIPTION/Admin create`, `LOGISTICS shippments`, `ORDERS/Vendor read`.

Checkout now uses the generic **`POST /cart/shipping-rates`** (one call prices every seller's package). The per-seller variant `/cart/shipping-rates/:vendorId` is not used. As a safety net only, if that call ever answers *"A ShipBubble category is missing…"*, checkout retries once with `category_id` = Light weight items and shows a “What are you ordering?” selector (`GET /vendor/shipping-categories`, with a built-in fallback list for buyers). Ideally the backend lets sellers set a category on products.

## Used by the app but not in Postman (kept, unchanged)

`/vendor/dashboard/{overview,revenue-chart,low-stock}`, `/vendor/transactions`, `/vendor/bookings*`, `/bookings/:id/payment`, `/wishlist/items/:id/move-to-cart`, `/products/:id/reviews` (list), `/product/:id`.

## Modules with no backend → “Coming soon” in production

Hidden from the sidebar and routed to a consistent placeholder unless `VITE_USE_SAMPLE_DATA=true`: seller *Listings, Messages, Reviews, Customers, Campaigns, Promotions, AI*; admin *Seller approvals, directories, listing moderation, payments, promotions, KYC reviews, analytics, content, announcements, disputes, review moderation, settings*. Account sections without endpoints (vouchers, followed sellers, recently viewed, saved cards, newsletter, close account) were removed.

## Backend security note

`POST /auth/signin`, `GET /auth/user/sessions` and `POST /admin/admin/create` return the user’s **bcrypt `password` hash** in the response body. The UI never stores or renders it, but the API should stop sending it.
