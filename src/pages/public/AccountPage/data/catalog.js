// @ts-nocheck
import { alpha } from "@/config/brand";
import { palette } from "@/lib/theme";

export const SAMPLE_PRODUCTS = [
  {
    id: 2,
    category: "Fashion",
    name: "Classic Canvas Sneakers, All White",
    price: 9800,
    originalPrice: 13500,
    rating: 4,
    ratingCount: 3210,
    official: true,
    express: true,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: 3,
    category: "Fashion",
    name: "High-Top Basketball Shoes, Grip Sole",
    price: 24000,
    originalPrice: 29900,
    rating: 5,
    ratingCount: 1540,
    official: true,
    express: true,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: 4,
    category: "Fashion",
    name: "Slip-On Loafers, Everyday Comfort",
    price: 11200,
    originalPrice: null,
    rating: 4,
    ratingCount: 890,
    official: false,
    express: true,
    image:
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: 5,
    category: "Fashion",
    name: "Trail Running Shoes, Water Resistant",
    price: 27500,
    originalPrice: 33000,
    rating: 4,
    ratingCount: 2670,
    official: true,
    express: false,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=70",
  },
];

export const STATUS_STYLES = {
  Confirmed: { bg: alpha(palette.info, 0.12), color: palette.info },
  Completed: { bg: alpha(palette.success, 0.12), color: palette.success },
  Cancelled: { bg: alpha(palette.danger, 0.12), color: palette.danger },
};
