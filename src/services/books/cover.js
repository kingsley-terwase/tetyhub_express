import { palette } from "@/lib/theme";

const PAIRS = [
  [palette.primary, "#0B1B33"], [palette.accent, "#7A2E00"], ["#0E7C66", "#06312B"],
  ["#6D28D9", "#2A0F5C"], ["#B4234B", "#4A0B1F"], ["#1D4ED8", "#0B1B33"],
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const w of String(text).split(/\s+/).filter(Boolean)) {
    if ((line + " " + w).trim().length > max && line) { lines.push(line); line = w; } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}

/** A designed SVG cover (data URI) for books without an uploaded cover. */
export function makeCover({ title = "Untitled", author = "", id = 0, category = "" }) {
  const seed = Number(id) || [...String(title)].reduce((s, c) => s + c.charCodeAt(0), 0);
  const [a, b] = PAIRS[Math.abs(seed) % PAIRS.length];
  const text = wrap(title, 13).slice(0, 5)
    .map((l, i) => `<text x="40" y="${190 + i * 46}" font-size="38" font-weight="800" fill="#fff">${esc(l)}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" font-family="Nunito,Arial,sans-serif">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="400" height="600" fill="url(#g)"/><circle cx="340" cy="70" r="120" fill="#fff" fill-opacity=".08"/><circle cx="60" cy="560" r="150" fill="#fff" fill-opacity=".07"/>
<text x="40" y="84" font-size="14" font-weight="700" fill="#fff" fill-opacity=".8" letter-spacing="3">${esc(category.toUpperCase().slice(0, 24))}</text>
<rect x="40" y="110" width="56" height="6" rx="3" fill="${palette.accent}"/>${text}
<text x="40" y="548" font-size="20" font-weight="700" fill="#fff">${esc(author.slice(0, 26))}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Downscales an uploaded cover so it fits comfortably in browser storage. */
export function imageToDataUrl(file, maxW = 480) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, maxW / img.width);
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That image could not be read.")); };
    img.src = url;
  });
}
