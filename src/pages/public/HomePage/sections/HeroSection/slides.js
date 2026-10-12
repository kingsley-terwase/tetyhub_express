import { photo } from "@/mocks/marketplace";
import { palette } from "@/lib/theme";

/** Hero carousel content — edit copy, links and photos here. Colours come from the theme. */
export const SLIDES = [
  {
    id: "shop",
    eyebrow: "Mega marketplace",
    title: "Shop millions of products. Pay safely.",
    text: "Phones, fashion, home, beauty and more — from sellers verified by TetyHub.",
    cta: "Shop deals",
    to: "/categories",
    image: photo("1607082348824-0a96f2a4b9da", 900),
    background: `linear-gradient(120deg, ${palette.primaryDark} 0%, ${palette.primary} 70%)`,
  },
  {
    id: "services",
    eyebrow: "New · Book a pro",
    title: "Need it done? Book a trusted pro.",
    text: "Cleaning, repairs, beauty, events, tutoring — pay only when the job is done.",
    cta: "Find a service",
    to: "/services",
    image: photo("1581578731548-c64695cc6952", 900),
    background: `linear-gradient(120deg, #B85F00 0%, ${palette.accent} 75%)`,
  },
  {
    id: "sell",
    eyebrow: "Make money",
    title: "Be your own boss. Sell on TetyHub.",
    text: "Open your store free. We only earn a small commission when you do.",
    cta: "Start selling",
    to: "/sell",
    image: photo("1556742049-0cfed4f6a45d", 900),
    background: `linear-gradient(120deg, #07224d 0%, ${palette.primary} 100%)`,
  },
  {
    id: "safe",
    eyebrow: "Money protected",
    title: "Every payment held safely until you confirm.",
    text: "Escrow on bookings, fair dispute help and verified providers — shop without worry.",
    cta: "How it works",
    to: "/how-it-works",
    image: photo("1563013544-824ae1b704d3", 900),
    background: `linear-gradient(120deg, #0B6B3A 0%, ${palette.success} 80%)`,
  },
];
