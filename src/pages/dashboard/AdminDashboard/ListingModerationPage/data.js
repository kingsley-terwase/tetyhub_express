// @ts-nocheck
// ---- Mock listings — replace with a real moderation queue query ----
export const LISTINGS = [
  {
    id: "lst1",
    title: "iPhone 13 Pro — brand new, sealed box",
    seller: "TechDeals NG",
    category: "Electronics",
    price: 620000,
    image:
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=300&q=80",
    status: "flagged",
    reason: "Suspected counterfeit claim",
    submitted: "3h ago",
  },
  {
    id: "lst2",
    title: "3-bedroom fully furnished shortlet, Lekki Phase 1",
    seller: "UrbanStay",
    category: "Short-let apartments",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=300&q=80",
    status: "flagged",
    reason: "Possible duplicate of listing #4471",
    submitted: "6h ago",
  },
  {
    id: "lst3",
    title: "Deep home window cleaning (up to 3 rooms)",
    seller: "SparkleCo",
    category: "Home services",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=80",
    status: "pending",
    reason: null,
    submitted: "1d ago",
  },
  {
    id: "lst4",
    title: "Logo & brand identity design — 3 concepts",
    seller: "Studio Nine",
    category: "Design services",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=300&q=80",
    status: "pending",
    reason: null,
    submitted: "2d ago",
  },
  {
    id: "lst5",
    title: "Toyota Corolla 2015, tokunbo, clean title",
    seller: "AutoHub Lagos",
    category: "Vehicles",
    price: 8500000,
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=300&q=80",
    status: "approved",
    reason: null,
    submitted: "5d ago",
  },
  {
    id: "lst6",
    title: "Handmade ankara tote bags, wholesale",
    seller: "Adire & Co",
    category: "Fashion",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=300&q=80",
    status: "rejected",
    reason: "Images did not match description",
    submitted: "1w ago",
  },
];

export const TABS = [
  { key: "pending", label: "Pending" },
  { key: "flagged", label: "Flagged" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];
