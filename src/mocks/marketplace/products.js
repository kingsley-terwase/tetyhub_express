import { photo } from "./images";

/**
 * MOCK products — shape matches GET /products ({ id, name, price, compare_at_price,
 * discount, thumbnail, avg_rating, review_count, category_id, store_name }).
 * [id, name, store, price, compareAt, rating, reviews, category, photoId, stock]
 */
const rows = [
  ["m1", "Wireless Earbuds Pro — Noise Cancelling", "AudioHub", 42000, 65000, 4.6, 812, "electronics", "1590658268037-6bf12165a8df", 14],
  ["m2", "Smart Watch Series 8 — AMOLED", "PulseTech", 65000, 98000, 4.8, 640, "electronics", "1546868871-7041f2a55e12", 9],
  ["m3", "Samsung Galaxy A-Series 128GB", "MobileWorld", 189000, 235000, 4.5, 1203, "phones", "1598327105666-5b89351aff97", 22],
  ["m4", "iPhone 13 — 128GB, Midnight", "iStoreNG", 520000, 640000, 4.9, 2210, "phones", "1511707171634-5f897ff02aa9", 6],
  ["m5", "Ultra-Slim Laptop 15.6\" — 16GB RAM", "TechDepot", 485000, 590000, 4.7, 389, "electronics", "1496181133206-80ce9b88a853", 11],
  ["m6", "Running Sneakers — Lightweight Mesh", "StrideCo", 38500, 55000, 4.7, 1450, "fashion", "1542291026-7eec264c27ff", 40],
  ["m7", "Classic Leather Backpack", "UrbanCarry", 29900, 42000, 4.6, 530, "fashion", "1553062407-98eeb64c6a62", 25],
  ["m8", "Ankara Print Tote Bag — Handmade", "Deja Crafts", 18500, 24000, 4.8, 312, "fashion", "1584917865442-de89df76afd3", 31],
  ["m9", "Polarised Sunglasses — UV400", "Glare Studio", 15000, 22000, 4.5, 207, "fashion", "1572635196237-14b3f281503f", 52],
  ["m10", "Ergonomic Office Chair — Lumbar Support", "FurnHaus", 89900, 130000, 4.5, 275, "home-office", "1519677100203-a0e668c92439", 8],
  ["m11", "High-Speed Blender 1500W", "KitchenEdge", 63200, 85000, 4.4, 640, "appliances", "1570222094114-d054a817e56b", 17],
  ["m12", "4K Smart TV 55\" — HDR", "ViewMax", 410000, 520000, 4.6, 948, "electronics", "1593359677879-a4bb92f829d1", 5],
  ["m13", "Portable Bluetooth Speaker — Waterproof", "BassBox", 27500, 40000, 4.6, 1105, "electronics", "1608043152269-423dbba4e7e1", 36],
  ["m14", "Vitamin C Glow Serum Set", "Pure & Glow", 12500, 18000, 4.7, 2301, "beauty", "1556228720-195a672e8a03", 90],
  ["m15", "Signature Perfume — 100ml", "Scent Lane", 34000, 48000, 4.8, 760, "beauty", "1541643600914-78b084683601", 28],
  ["m16", "Pro Makeup Brush Kit — 24 pcs", "GlamBox", 16800, 26000, 4.6, 982, "beauty", "1522335789203-aabd1fc54bc9", 44],
  ["m17", "Wireless Gaming Controller", "GameZone", 31000, 45000, 4.7, 1320, "gaming", "1606144042614-b2417e99c4e3", 20],
  ["m18", "Premium Football — Size 5", "SportsPro", 9800, 14000, 4.5, 410, "sports", "1575361204480-aadea25e6e68", 60],
  ["m19", "Organic Pantry Hamper — 12 items", "FreshBasket", 24500, 32000, 4.6, 520, "supermarket", "1542838132-92c53300491e", 33],
  ["m20", "Baby Care Starter Kit", "TinyTots", 21000, 29000, 4.8, 640, "baby", "1515488042361-ee00e0ddd4e4", 18],
  ["m21", "Denim Jacket — Unisex", "UrbanThread", 24000, 35000, 4.6, 388, "fashion", "1551028719-00167b16eac5", 29],
  ["m22", "Mirrorless Camera Kit — 24MP", "LensCraft", 395000, 470000, 4.9, 156, "electronics", "1526170375885-4d8ecf77b99f", 4],
  ["m23", "Over-Ear Studio Headphones", "AudioHub", 36500, 52000, 4.7, 890, "electronics", "1583394838336-acd977736f90", 19],
  ["m24", "Notebook & Pen Gift Set", "PaperTrail", 6500, 9000, 4.5, 275, "books", "1512820790803-83ca734da794", 75],
];

export const MOCK_PRODUCTS = rows.map(([id, name, store, price, cmp, rating, reviews, category_id, img, stock]) => ({
  id,
  name,
  store_name: store,
  price: String(price),
  compare_at_price: String(cmp),
  discount: Math.round(100 - (price / cmp) * 100),
  thumbnail: photo(img, 600),
  avg_rating: String(rating),
  review_count: reviews,
  category_id,
  stock,
  mock: true,
}));
