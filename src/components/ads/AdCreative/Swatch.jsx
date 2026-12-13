import { themeVars } from "@/services/ads/themes";
import Motif from "./Motif";

/** Tiny themed tile with the illustration — used where a full creative would be too big (tables, lists). */
export default function Swatch({ creative, size = 52 }) {
  return (
    <span style={{ ...themeVars(creative.theme), width: size, height: size, flex: "none", display: "grid", placeItems: "center", borderRadius: 14, overflow: "hidden", background: "linear-gradient(135deg, var(--ad-a), var(--ad-b) 60%, var(--ad-c))" }}>
      {creative.image ? <img src={creative.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Motif id={creative.motif} className="" />}
    </span>
  );
}
