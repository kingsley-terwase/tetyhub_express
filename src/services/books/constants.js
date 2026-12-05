// Mock book service — settings shared by the API layer, the form and the public pages.
export const OWNER_ID = "me";
export const MAX_PDF_MB = 50;
export const MAX_COVER_MB = 5;

export const BOOK_CATEGORIES = [
  "Fiction", "Non-fiction", "Business & Finance", "Technology", "Self-development",
  "Faith & Spirituality", "Education", "Children", "Poetry", "Health & Wellness", "Biography", "Romance",
];

export const BOOK_LANGUAGES = ["English", "Yoruba", "Igbo", "Hausa", "French", "Pidgin"];

export const BOOK_SORTS = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most read" },
  { value: "rating", label: "Top rated" },
  { value: "price_asc", label: "Price: low to high" },
];

export const formatBytes = (n = 0) =>
  n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
