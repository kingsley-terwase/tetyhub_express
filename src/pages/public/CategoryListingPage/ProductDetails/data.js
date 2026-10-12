// @ts-nocheck
import whatsappIcon from "/Image/whatsapp.png";
import facebookIcon from "/Image/fb.png";
import twitterIcon from "/Image/x.png";

export const PAYMENT_METHODS = ["Card", "Pay on Delivery", "Bank Transfer"];

// No reviews/ratings-breakdown/seller endpoint exists anywhere in the
// collection. Rather than silently fake-wire these to something that
// doesn't exist, they stay as clearly-labelled placeholders until a real
// endpoint shows up. Swap MOCK_REVIEWS/MOCK_SELLER_INFO/MOCK_RATING_BREAKDOWN
// for real hook data the same way `product` below was swapped in.
export const MOCK_SELLER_INFO = {
  name: "Marketplace Seller",
  rating: 4.5,
  responseRate: 90,
  followers: 1000,
};

export const MOCK_RATING_BREAKDOWN = [
  { stars: 5, percent: 60 },
  { stars: 4, percent: 25 },
  { stars: 3, percent: 8 },
  { stars: 2, percent: 4 },
  { stars: 1, percent: 3 },
];

export const MOCK_REVIEWS = [
  {
    name: "Adaeze O.",
    verified: true,
    rating: 5,
    date: "12-09-2026",
    comment:
      "Arrived faster than I expected and exactly as described in the listing photos. No complaints.",
  },
  {
    name: "Ibrahim S.",
    verified: true,
    rating: 4,
    date: "06-09-2026",
    comment:
      "Good value for the price. Would buy from this seller again without hesitation.",
  },
];

// Placeholder logistics data — no delivery-zones API exists in the collection.
export const STATES = ["Lagos", "Kano", "Rivers", "Oyo"];

export const AREAS_BY_STATE = {
  Lagos: ["Lekki-Ajah (Sangotedo)", "Ikeja", "Surulere", "Yaba"],
  Kano: ["Nasarawa", "Fagge", "Sabon Gari"],
  Rivers: ["Port Harcourt GRA", "Trans-Amadi"],
  Oyo: ["Bodija", "Ring Road"],
};

export const SHARE_ICONS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: whatsappIcon,
    urlTemplate: (url, text) => `https://wa.me/?text=${text}%20${url}`,
  },
  {
    key: "facebook",
    label: "Facebook",
    icon: facebookIcon,
    urlTemplate: (url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  },
  {
    key: "twitter",
    label: "X",
    icon: twitterIcon,
    urlTemplate: (url, text) =>
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
  },
];
