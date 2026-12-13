/**
 * Every spot on the platform where an ad can appear. Admin edits price / slots / on-off in
 * Ads & Campaigns → Placements. `wire` + `box` draw the little page diagram shown to advertisers
 * (box = [x, y, w, h] on a 120 × 80 canvas).
 */
export const FORMATS = {
  modal: { label: "Popup", size: "900 × 520" },
  strip: { label: "Text strip", size: "Text only" },
  leaderboard: { label: "Leaderboard", size: "970 × 150" },
  billboard: { label: "Billboard", size: "970 × 260" },
  rectangle: { label: "Rectangle", size: "300 × 250" },
  card: { label: "Grid card", size: "280 × 350" },
};

export const PLACEMENT_GROUPS = [
  { id: "all", label: "All spots" },
  { id: "Home", label: "Home" },
  { id: "Shop", label: "Shop pages" },
  { id: "Services & Books", label: "Services & books" },
  { id: "Everywhere", label: "Sitewide" },
];

const P = (id, name, group, page, format, pricePerDay, reach, slots, wire, box, tagline, extra = {}) => ({ id, name, group, page, format, pricePerDay, reach, slots, enabled: true, wire, box, tagline, ...extra });

export const PLACEMENTS = [
  P("home-modal", "Landing popup", "Home", "Home page", "modal", 45000, 14000, 3, "home", [30, 18, 60, 44], "The first thing every visitor sees when they arrive."),
  P("top-strip", "Header strip", "Everywhere", "Every page", "strip", 15000, 42000, 4, "home", [0, 0, 120, 4], "A one-line message above the header on every public page."),
  P("home-leaderboard", "Home · below hero", "Home", "Home page", "leaderboard", 30000, 11000, 3, "home", [6, 33, 108, 8], "Wide banner right under the hero carousel."),
  P("home-billboard", "Home · mid-page billboard", "Home", "Home page", "billboard", 25000, 8500, 3, "home", [6, 50, 108, 12], "A big, roomy banner between the product shelves."),
  P("home-lower", "Home · lower banner", "Home", "Home page", "billboard", 18000, 5200, 2, "home", [6, 66, 108, 10], "Seen by shoppers who scroll deep."),
  P("category-top", "Category · top banner", "Shop", "Category pages", "leaderboard", 22000, 7800, 3, "category", [30, 14, 84, 9], "Above the product grid for buyers already browsing."),
  P("category-inline", "Category · in the grid", "Shop", "Category pages", "card", 20000, 6400, 2, "category", [66, 36, 22, 22], "A card that sits right between products."),
  P("category-sidebar", "Category · sidebar", "Shop", "Category pages", "rectangle", 14000, 5600, 4, "category", [6, 48, 20, 20], "Under the filters, next to the products."),
  P("product-sidebar", "Product · beside buy box", "Shop", "Product pages", "rectangle", 16000, 6100, 3, "product", [68, 42, 40, 22], "Next to the Add to cart button."),
  P("services-top", "Services · top banner", "Services & Books", "Services page", "leaderboard", 12000, 3900, 3, "list", [6, 30, 108, 9], "Seen by people booking a service."),
  P("books-top", "Books · top banner", "Services & Books", "Books page", "leaderboard", 10000, 3100, 3, "list", [6, 30, 108, 9], "Seen by readers browsing TetyHub Books."),
  P("cart-banner", "Cart · below your items", "Shop", "Cart page", "leaderboard", 12000, 4300, 3, "cart", [6, 54, 70, 9], "Last-chance offer while shoppers are about to pay."),
  P("vendor-dashboard", "Seller dashboard", "Everywhere", "Seller dashboard", "leaderboard", 0, 1800, 2, "dash", [6, 18, 108, 9], "Platform messages to sellers (TetyHub only).", { houseOnly: true }),
];

export const placementById = (list, id) => list.find((p) => p.id === id);
