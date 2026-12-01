/**
 * Pushes the brand tokens into the browser:
 *   1. loads the Google Fonts named in brand.fonts (one <link>, built from config)
 *   2. publishes CSS custom properties (--th-*) so plain CSS can use the tokens
 *
 * Called once before first render (main.jsx) and again whenever light/dark flips.
 */
import {
  colors,
  fonts,
  fontStack,
  googleFontsUrl,
  primaryScale,
  shape,
  surfaces,
} from "@/config/brand";

const FONT_LINK_ID = "th-brand-fonts";

export function applyBrandFonts() {
  if (typeof document === "undefined") return;
  const href = googleFontsUrl();
  let link = document.getElementById(FONT_LINK_ID);
  if (!link) {
    link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  if (link.getAttribute("href") !== href) link.setAttribute("href", href);
}

/** @param {"light" | "dark"} mode */
export function applyBrandVariables(mode = "light") {
  if (typeof document === "undefined") return;
  const s = surfaces[mode];
  const root = document.documentElement;
  const vars = {
    "--th-font-body": fontStack(fonts.body),
    "--th-font-display": fontStack(fonts.display),
    "--th-font-mono": fontStack(fonts.mono),
    "--th-primary": mode === "dark" ? primaryScale[400] : colors.primary,
    "--th-primary-strong": primaryScale[700],
    "--th-accent": colors.accent,
    "--th-success": colors.success,
    "--th-warning": colors.warning,
    "--th-danger": colors.danger,
    "--th-info": colors.info,
    "--th-bg": s.page,
    "--th-bg-subtle": s.subtle,
    "--th-card": s.card,
    "--th-border": s.border,
    "--th-text": s.text,
    "--th-text-secondary": s.textSecondary,
    "--th-radius": `${shape.radius}px`,
    "--th-bone": mode === "dark" ? "rgba(160, 180, 220, .12)" : "rgba(127, 140, 165, .16)",
    "--th-bone-glow": mode === "dark" ? "rgba(255, 255, 255, .08)" : "rgba(255, 255, 255, .6)",
  };
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  root.setAttribute("data-theme", mode);
  root.style.colorScheme = mode;
}
