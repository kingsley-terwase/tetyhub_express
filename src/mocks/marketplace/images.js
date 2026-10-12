/** Unsplash helper. Components render these through <SmartImage>, which falls back to brand artwork if a photo is unavailable. */
export const photo = (id, w = 640) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
