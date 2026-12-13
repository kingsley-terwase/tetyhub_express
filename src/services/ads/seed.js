import { PLACEMENTS } from "./placements";

const DAY = 86400000;
const iso = (t) => new Date(t).toISOString();
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; };
const hash = (str) => [...str].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 2147483647, 7) || 1;

export const DEFAULT_SETTINGS = {
  modal: { enabled: true, delayMs: 700, frequency: "visit" }, // visit = every page load · session · daily
  rotationMs: 6500,
  autoApprove: false,
  houseFallback: true,
  minDays: 3,
  maxDays: 60,
  vatPct: 7.5,
  discounts: [{ days: 7, pct: 10 }, { days: 14, pct: 15 }, { days: 30, pct: 25 }],
  banned: ["guaranteed cure", "100% cure", "miracle", "lose 10kg", "get rich quick", "double your money"],
};

/** 14 days of plausible numbers. Today is partial so live tracking looks natural. */
function series(id, daily, ctrBase, startedDaysAgo, now) {
  const r = rng(hash(id));
  return Array.from({ length: 14 }, (_, i) => {
    const ago = 13 - i;
    const d = iso(now - ago * DAY).slice(0, 10);
    if (ago > startedDaysAgo) return { d, i: 0, c: 0 };
    const wave = 0.8 + 0.4 * Math.sin(i / 2.2) + r() * 0.3;
    const impressions = Math.round(daily * wave * (ago === 0 ? 0.55 : 1));
    return { d, i: impressions, c: Math.round(impressions * ctrBase * (0.8 + r() * 0.5)) };
  });
}

const totals = (daily) => daily.reduce((a, x) => ({ impressions: a.impressions + x.i, clicks: a.clicks + x.c }), { impressions: 0, clicks: 0 });

export function buildSeed(now = Date.now()) {
  const C = (id, o) => {
    const startedAgo = o.startAgo ?? 6;
    const dailyReach = o.placements.reduce((a, pid) => a + (PLACEMENTS.find((p) => p.id === pid)?.reach ?? 0), 0) * (o.share ?? 0.16);
    const daily = (o.approval ?? "approved") === "approved" && startedAgo >= 0 ? series(id, dailyReach, o.ctr ?? 0.021, startedAgo, now) : series(id, 0, 0, -1, now);
    return {
      id, vendorId: o.vendorId ?? null, house: Boolean(o.house), advertiser: o.advertiser, name: o.name, placements: o.placements,
      creative: { theme: "harmattan", motif: "bag", image: null, badge: "", body: "", cta: "Shop now", price: "", code: "", countdown: false, href: "/categories", ...o.creative },
      startsAt: iso(now - startedAgo * DAY), endsAt: iso(now + (o.endIn ?? 9) * DAY),
      approval: o.approval ?? "approved", paused: Boolean(o.paused), rejectReason: o.rejectReason ?? "",
      paid: o.paid ?? 0, createdAt: iso(now - (startedAgo + 2) * DAY), updatedAt: iso(now),
      stats: totals(daily), daily,
      history: [{ at: iso(now - (startedAgo + 2) * DAY), type: "submitted", note: "Campaign submitted" }, ...(o.approval === "approved" ? [{ at: iso(now - (startedAgo + 1) * DAY), type: "approved", note: "Approved by TetyHub" }] : []), ...(o.approval === "rejected" ? [{ at: iso(now - DAY), type: "rejected", note: o.rejectReason }] : [])],
    };
  };
  const ME = "$me";
  const campaigns = [
    C("cmp_h1", { house: true, advertiser: { name: "TetyHub", initials: "T" }, name: "Detty December mega sale", placements: ["home-modal", "home-leaderboard"], startAgo: 4, endIn: 9, share: 0.22, ctr: 0.034,
      creative: { theme: "harmattan", motif: "gift", badge: "Up to 60% off", headline: "Detty December is here. Shop the sparkle.", body: "Thousands of deals on gadgets, fashion, home and services, all protected by escrow and fast delivery.", cta: "Shop the sale", code: "DETTY26", countdown: true, href: "/categories" } }),
    C("cmp_h2", { house: true, advertiser: { name: "TetyHub", initials: "T" }, name: "Free delivery weekend", placements: ["top-strip"], startAgo: 2, endIn: 3, share: 0.04, ctr: 0.012,
      creative: { theme: "jollof", badge: "This weekend", headline: "Free delivery on orders over ₦25,000", cta: "Shop now", href: "/categories" } }),
    C("cmp_h3", { house: true, advertiser: { name: "TetyHub", initials: "T" }, name: "Open a store", placements: ["home-lower", "cart-banner"], startAgo: 10, endIn: 30, share: 0.1, ctr: 0.016,
      creative: { theme: "kente", motif: "bag", badge: "0% setup fee", headline: "Got something to sell? Start earning today.", body: "Open your store free, get verified, list in minutes and get paid straight to your bank.", cta: "Open a store", href: "/sell" } }),
    C("cmp_h4", { house: true, advertiser: { name: "TetyHub Ads", initials: "T" }, name: "Grow with TetyHub Ads", placements: ["vendor-dashboard"], startAgo: 12, endIn: 40, share: 0.3, ctr: 0.06,
      creative: { theme: "adire", motif: "tag", badge: "From ₦10,000/day", headline: "Put your store in front of thousands.", body: "Run a banner or popup campaign and pay with your ad credits. Results show up here in real time.", cta: "Start a campaign", href: "/dashboard/seller/advertising/new" } }),
    C("cmp_v1", { vendorId: ME, advertiser: { name: "Kwari Fabrics Hub", initials: "KF" }, name: "Ankara week", placements: ["home-billboard", "category-top"], startAgo: 5, endIn: 9, paid: 396900, ctr: 0.026,
      creative: { theme: "kente", motif: "shirt", badge: "20% off", headline: "Ankara week. Fresh prints, fair prices.", body: "Premium Kantin Kwari wax prints, cut to order and delivered nationwide.", cta: "Shop fabrics", price: "From ₦4,500/yard", href: "/categories" } }),
    C("cmp_v2", { vendorId: ME, advertiser: { name: "Dala Gadgets", initials: "DG" }, name: "Phone flash deals", placements: ["home-modal", "top-strip", "category-sidebar", "product-sidebar"], startAgo: 3, endIn: 4, paid: 543000, share: 0.2, ctr: 0.031,
      creative: { theme: "adire", motif: "phone", badge: "Flash deal", headline: "Brand-new phones. Official warranty.", body: "iPhone, Samsung and Tecno at the best prices in Kano, with free same-day delivery.", cta: "See phones", price: "From ₦95,000", code: "DALA10", countdown: true, href: "/categories" } }),
    C("cmp_v3", { vendorId: ME, advertiser: { name: "Mama Chioma's Kitchen", initials: "MC" }, name: "Weekend jollof express", placements: ["category-inline", "cart-banner"], approval: "pending", startAgo: -1, endIn: 8, paid: 128800,
      creative: { theme: "jollof", motif: "bowl", badge: "Order by 2pm", headline: "Party jollof, delivered hot.", body: "Smoky party jollof, fried plantain and chicken. Trays for 10 to 200 guests.", cta: "Book catering", href: "/services" } }),
    C("cmp_v4", { vendorId: ME, advertiser: { name: "Harmattan Skin Co.", initials: "HS" }, name: "Harmattan skin relief", placements: ["category-top"], approval: "approved", startAgo: -3, endIn: 10, paid: 253000,
      creative: { theme: "bloom", motif: "gift", badge: "New", headline: "Say goodbye to dry, ashy skin.", body: "Shea-rich body butter made in small batches. Gift sets available.", cta: "Shop now", href: "/categories" } }),
    C("cmp_v5", { vendorId: ME, advertiser: { name: "Slim Tea NG", initials: "ST" }, name: "Slimming tea promo", placements: ["services-top"], approval: "rejected", startAgo: -1, endIn: 7, paid: 0, rejectReason: "Health claims we can't verify (“lose 10kg in 3 days”) aren't allowed. Remove the claim and resubmit.",
      creative: { theme: "mint", motif: "gift", badge: "Miracle tea", headline: "Miracle tea: lose 10kg in 3 days", body: "Guaranteed cure for belly fat.", cta: "Order now", href: "/categories" } }),
    C("cmp_v6", { vendorId: ME, advertiser: { name: "Kwari Fabrics Hub", initials: "KF" }, name: "Back to school sale", placements: ["home-leaderboard"], startAgo: 22, endIn: -8, paid: 270000, ctr: 0.018,
      creative: { theme: "sunrise", motif: "book", badge: "Ended", headline: "School uniforms, ready in 48 hours.", body: "Quality fabrics and fast tailoring.", cta: "Order now", href: "/categories" } }),
    C("cmp_o1", { vendorId: "v-arewa", advertiser: { name: "Arewa Oud House", initials: "AO" }, name: "Oud & perfumes", placements: ["home-billboard", "category-sidebar"], startAgo: 6, endIn: 15, paid: 297000, ctr: 0.024,
      creative: { theme: "sunrise", motif: "tag", badge: "Gift sets", headline: "Oud that lasts all day.", body: "Hand-blended attars and incense from Kano. Gift-ready boxes for every budget.", cta: "Explore scents", price: "From ₦6,000", href: "/categories" } }),
    C("cmp_o2", { vendorId: "v-booknook", advertiser: { name: "BookNook Naija", initials: "BN" }, name: "Read more this December", placements: ["books-top", "home-lower", "category-sidebar"], startAgo: 8, endIn: 20, paid: 252000, ctr: 0.029,
      creative: { theme: "mint", motif: "book", badge: "Buy 2 get 1", headline: "Your next favourite book is here.", body: "Naija authors, business classics and kids' stories. Read instantly on TetyHub Library.", cta: "Browse books", href: "/books" } }),
    C("cmp_o3", { vendorId: "v-fixit", advertiser: { name: "FixIt Pro", initials: "FP" }, name: "Phone & laptop repair", placements: ["services-top", "product-sidebar"], startAgo: 4, endIn: 12, paid: 196000, ctr: 0.022,
      creative: { theme: "harmattan", motif: "tools", badge: "Same-day fix", headline: "Cracked screen? Back in an hour.", body: "Verified technicians come to you. Pay only when the job is done.", cta: "Book a repair", href: "/services" } }),
    C("cmp_o4", { vendorId: "v-glow", advertiser: { name: "Glow by Amina", initials: "GA" }, name: "Bridal makeup", placements: ["services-top", "cart-banner"], approval: "pending", startAgo: -2, endIn: 9, paid: 176000,
      creative: { theme: "bloom", motif: "gift", badge: "Book now", headline: "Your glow-up, on your schedule.", body: "Bridal and party makeup artists who come to your door.", cta: "Book a artist", href: "/services" } }),
    C("cmp_o5", { vendorId: "v-chioma", advertiser: { name: "Detty Events & Catering", initials: "DE" }, name: "Party planning", placements: ["services-top", "home-billboard", "cart-banner"], startAgo: 7, endIn: 14, paid: 410000, ctr: 0.027,
      creative: { theme: "jollof", motif: "bowl", badge: "Free tasting", headline: "Plan the party. We'll handle the rest.", body: "Catering, decor and DJs for weddings, birthdays and end-of-year parties.", cta: "Get a quote", href: "/services" } }),
    C("cmp_o6", { vendorId: "v-kicks", advertiser: { name: "Lagos Kicks", initials: "LK" }, name: "Sneaker drop", placements: ["category-inline", "category-sidebar"], startAgo: 5, endIn: 10, paid: 306000, ctr: 0.033,
      creative: { theme: "adire", motif: "shirt", badge: "Just dropped", headline: "Fresh kicks for the Detty season.", body: "Authentic sneakers, 7-day returns and delivery in 48 hours.", cta: "Shop sneakers", price: "From ₦28,000", href: "/categories" } }),
  ];
  const payments = campaigns.filter((c) => c.paid > 0).map((c, i) => ({ id: `pay_${i + 1}`, vendorId: c.vendorId, campaignId: c.id, campaignName: c.name, amount: c.paid, method: i % 3 === 0 ? "credits" : "card", at: c.createdAt, kind: "campaign" }));
  return { campaigns, payments, credits: 250000, placements: PLACEMENTS.map((p) => ({ ...p })), settings: DEFAULT_SETTINGS };
}
