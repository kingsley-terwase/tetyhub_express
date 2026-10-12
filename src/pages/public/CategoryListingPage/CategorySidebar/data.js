// @ts-nocheck
// No real endpoint for brands, discount buckets, or seller score in the
// collection — these three sections stay local UI state only. If/when a
// brand-list or filter endpoint shows up, swap BRANDS for a fetched list
// the same way CATEGORY below was swapped.
export const BRANDS = ["Adidas", "Samsung", "Nike", "Sony", "LG", "HP"];

export const DISCOUNTS = [
  "50% or more",
  "40% or more",
  "30% or more",
  "20% or more",
  "10% or more",
];

export const RATINGS = [4, 3, 2, 1];

export const DEFAULT_PRICE_RANGE = [0, 13088243];
