/**
 * Creative themes. Every ad is a gradient + a West-African textile pattern (rings, diamonds,
 * zig-zag…) in one of these palettes, so campaigns look hand-made and still feel like one marketplace.
 */
export const THEMES = {
  harmattan: { label: "Harmattan", a: "#0A2D63", b: "#0F4CA7", c: "#2E7BE0", ink: "#FFFFFF", pop: "#F7941D", popInk: "#2B1600", pattern: "rings", line: "#FFFFFF", cta: "#F7941D", ctaInk: "#2B1600" },
  jollof: { label: "Jollof", a: "#8F1608", b: "#DB3B14", c: "#FF8A3D", ink: "#FFFFFF", pop: "#FFE27A", popInk: "#3D0F00", pattern: "diamonds", line: "#FFFFFF", cta: "#DB3B14", ctaInk: "#FFFFFF" },
  kente: { label: "Kente", a: "#06301F", b: "#0B6B49", c: "#E0A800", ink: "#FFFFFF", pop: "#FFC928", popInk: "#241A00", pattern: "zigzag", line: "#FFFFFF", cta: "#0B6B49", ctaInk: "#FFFFFF" },
  adire: { label: "Adire indigo", a: "#14103C", b: "#2B2790", c: "#6A5BFF", ink: "#FFFFFF", pop: "#FFE9B8", popInk: "#14103C", pattern: "dots", line: "#FFFFFF", cta: "#2B2790", ctaInk: "#FFFFFF" },
  mint: { label: "Fresh mint", a: "#04423F", b: "#0E8C80", c: "#3BD6B5", ink: "#FFFFFF", pop: "#FFE45E", popInk: "#1F2A00", pattern: "waves", line: "#FFFFFF", cta: "#0E8C80", ctaInk: "#FFFFFF" },
  bloom: { label: "Bloom", a: "#4F0F66", b: "#B0238F", c: "#FF5FA2", ink: "#FFFFFF", pop: "#FFF0F6", popInk: "#4F0F66", pattern: "petals", line: "#FFFFFF", cta: "#B0238F", ctaInk: "#FFFFFF" },
  sunrise: { label: "Sunrise", a: "#FFF8E6", b: "#FFE08A", c: "#FFB547", ink: "#2A1A00", pop: "#0F4CA7", popInk: "#FFFFFF", pattern: "dots", line: "#8A5A00", cta: "#0F4CA7", ctaInk: "#FFFFFF" },
};

export const THEME_LIST = Object.entries(THEMES).map(([id, t]) => ({ id, ...t }));

export const MOTIFS = [
  { id: "bag", label: "Shopping bag" },
  { id: "phone", label: "Gadgets" },
  { id: "shirt", label: "Fashion" },
  { id: "bowl", label: "Food" },
  { id: "book", label: "Books" },
  { id: "gift", label: "Gifts" },
  { id: "tools", label: "Services" },
  { id: "tag", label: "Deals" },
];

const TILE = {
  rings: (l) => `<circle cx='28' cy='28' r='22' fill='none' stroke='${l}' stroke-width='2'/><circle cx='28' cy='28' r='13' fill='none' stroke='${l}' stroke-width='2'/><circle cx='28' cy='28' r='4' fill='${l}'/>`,
  diamonds: (l) => `<path d='M28 4 52 28 28 52 4 28Z' fill='none' stroke='${l}' stroke-width='2'/><path d='M28 17 39 28 28 39 17 28Z' fill='${l}'/>`,
  zigzag: (l) => `<path d='M0 16 14 4 28 16 42 4 56 16M0 40 14 28 28 40 42 28 56 40M0 64 14 52 28 64 42 52 56 64' fill='none' stroke='${l}' stroke-width='2.4'/>`,
  dots: (l) => `<circle cx='14' cy='14' r='3.4' fill='${l}'/><circle cx='42' cy='42' r='3.4' fill='${l}'/><circle cx='42' cy='14' r='1.6' fill='${l}'/><circle cx='14' cy='42' r='1.6' fill='${l}'/>`,
  waves: (l) => `<path d='M0 14q14-14 28 0t28 0M0 42q14-14 28 0t28 0' fill='none' stroke='${l}' stroke-width='2.4'/>`,
  petals: (l) => `<g fill='none' stroke='${l}' stroke-width='2'><ellipse cx='28' cy='16' rx='6' ry='12'/><ellipse cx='28' cy='40' rx='6' ry='12'/><ellipse cx='16' cy='28' rx='12' ry='6'/><ellipse cx='40' cy='28' rx='12' ry='6'/></g><circle cx='28' cy='28' r='3' fill='${l}'/>`,
};

/** CSS `url(...)` for a theme's repeating pattern (a tiny inline SVG, so no network request). */
export function patternUrl(themeId) {
  const t = THEMES[themeId] ?? THEMES.harmattan;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' opacity='.16'>${TILE[t.pattern](t.line)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** Inline CSS variables consumed by src/styles/ads.css. */
export function themeVars(themeId) {
  const t = THEMES[themeId] ?? THEMES.harmattan;
  return { "--ad-a": t.a, "--ad-b": t.b, "--ad-c": t.c, "--ad-ink": t.ink, "--ad-pop": t.pop, "--ad-pop-ink": t.popInk, "--ad-cta": t.cta, "--ad-cta-ink": t.ctaInk, "--ad-pattern": patternUrl(themeId) };
}
