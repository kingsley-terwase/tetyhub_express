import { fullName } from "@/lib/format";

const DAY = 864e5;
export const dateStr = (t) => new Date(t).toISOString().slice(0, 10);
export const tomorrow = () => dateStr(Date.now() + DAY);
export const startIso = (d) => new Date(`${d}T00:00:00`).toISOString();
export const endIso = (d, days) => new Date(new Date(`${d}T00:00:00`).getTime() + days * DAY - 60000).toISOString();

export const advertiserFor = (user, house) => {
  if (house) return { name: "TetyHub", initials: "T" };
  const name = user?.store_name || user?.business_name || user?.vendor?.store_name || (user ? fullName(user) : "") || "My Store";
  return { name, initials: name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() };
};

export const blankCreative = () => ({ theme: "harmattan", motif: "bag", image: null, badge: "", headline: "", body: "", cta: "Shop now", price: "", code: "", countdown: false, href: "/categories" });

export const initialForm = (existing) => existing
  ? { name: existing.name, placements: existing.placements, creative: { ...blankCreative(), ...existing.creative }, days: Math.max(3, Math.round((new Date(existing.endsAt) - new Date(existing.startsAt)) / DAY)), start: dateStr(Math.max(Date.now() + DAY, new Date(existing.startsAt).getTime())), method: "credits", agree: false }
  : { name: "", placements: [], creative: blankCreative(), days: 7, start: tomorrow(), method: "credits", agree: false };

export const CTA_OPTIONS = ["Shop now", "Learn more", "Book now", "See offers", "Order now", "Get a quote", "Visit store"].map((v) => ({ value: v, label: v }));

export const SAMPLES = [
  { theme: "kente", motif: "shirt", badge: "20% off", headline: "Ankara week. Fresh prints, fair prices.", body: "Premium wax prints, cut to order and delivered nationwide.", cta: "Shop now", price: "From ₦4,500/yard" },
  { theme: "adire", motif: "phone", badge: "Flash deal", headline: "Brand-new phones. Official warranty.", body: "iPhone, Samsung and Tecno with free same-day delivery.", cta: "See offers", price: "From ₦95,000" },
  { theme: "jollof", motif: "bowl", badge: "Order by 2pm", headline: "Party jollof, delivered hot.", body: "Trays for 10 to 200 guests, plantain and chicken included.", cta: "Book now", price: "" },
  { theme: "bloom", motif: "gift", badge: "New", headline: "Gift sets she will actually use.", body: "Shea body butter, soaps and candles, beautifully boxed.", cta: "Shop now", price: "From ₦8,000" },
];
