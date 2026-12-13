/* ─────────────────────────────────── fonts ───────────────────────────────── */

/**
 * Only the Google Font NAME and weights matter. applyBrand.js builds the
 * <link> tag from this, and every `typefaces.*` token resolves to it.
 */
export const fonts = {
  display: {
    family: "Nunito",
    weights: [600, 700, 800, 900],
    fallback: "Nunito, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  body: {
    family: "Nunito",
    weights: [400, 500, 600, 700],
    fallback: "Nunito, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  mono: {
    family: "JetBrains Mono",
    weights: [400, 500, 600],
    fallback: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace",
  },
};

export const fontStack = (f) => `"${f.family}", ${f.fallback}`;

/** Builds the single Google Fonts stylesheet URL for everything in `fonts`. */
export function googleFontsUrl() {
  const merged = {};
  Object.values(fonts).forEach((f) => {
    merged[f.family] = [...new Set([...(merged[f.family] ?? []), ...f.weights])].sort((x, y) => x - y);
  });
  const families = Object.entries(merged)
    .map(([name, w]) => `family=${name.replace(/ /g, "+")}:wght@${w.join(";")}`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}
