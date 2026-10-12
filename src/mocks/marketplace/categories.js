import { photo } from "./images";

/** MOCK product categories — shape matches GET /categories ({ id, name, slug, image }). Used only if the API is unreachable. */
const rows = [
  ["phones", "Phones & Tablets", "1511707171634-5f897ff02aa9"],
  ["electronics", "Electronics", "1593359677879-a4bb92f829d1"],
  ["fashion", "Fashion", "1515886657613-9f3515b0c78f"],
  ["home-office", "Home & Office", "1519677100203-a0e668c92439"],
  ["appliances", "Appliances", "1570222094114-d054a817e56b"],
  ["beauty", "Health & Beauty", "1556228720-195a672e8a03"],
  ["supermarket", "Supermarket", "1542838132-92c53300491e"],
  ["gaming", "Gaming", "1606144042614-b2417e99c4e3"],
  ["sports", "Sporting Goods", "1575361204480-aadea25e6e68"],
  ["baby", "Baby Products", "1515488042361-ee00e0ddd4e4"],
  ["automotive", "Automotive", "1492144534655-ae79c964c9d7"],
  ["books", "Books & Stationery", "1512820790803-83ca734da794"],
];

export const MOCK_CATEGORIES = rows.map(([id, name, img]) => ({
  id,
  name,
  slug: id,
  status: true,
  image: photo(img, 360),
}));
