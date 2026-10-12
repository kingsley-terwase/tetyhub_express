// Fails when a source file exceeds the team limit (default 150 lines).
// Run: npm run check:length
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const LIMIT = Number(process.env.MAX_LINES ?? 150);
const bad = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jsx?|mjs)$/.test(name)) {
      const t = readFileSync(p, "utf8"); const n = t.split("\n").length - (t.endsWith("\n") ? 1 : 0);
      if (n > LIMIT) bad.push([n, p]);
    }
  }
};
walk("src");
bad.sort((a, b) => b[0] - a[0]).forEach(([n, p]) => console.log(`${String(n).padStart(4)}  ${p}`));
console.log(bad.length ? `\n${bad.length} file(s) over ${LIMIT} lines` : `All files are ≤ ${LIMIT} lines ✔`);
process.exit(bad.length ? 1 : 0);
