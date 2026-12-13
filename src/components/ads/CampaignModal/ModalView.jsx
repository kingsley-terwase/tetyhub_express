import { Dismiss24Regular, ChevronLeft24Regular, ChevronRight24Regular } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { notification } from "@/lib/notification";
import { themeVars } from "@/services/ads/themes";
import Motif from "../AdCreative/Motif";
import Confetti from "./Confetti";
import Countdown from "./Countdown";

const copy = async (code) => {
  try { await navigator.clipboard.writeText(code); } catch { /* clipboard blocked: the toast still tells them the code */ }
  notification.success(`Code ${code} copied. Use it at checkout.`);
};

/**
 * The popup itself. `campaign` = { creative, advertiser, endsAt }.
 * `inline` renders it as a normal block (used by the scaled preview in the campaign builder).
 */
export default function ModalView({ campaign, onClose, onCta, index = 0, total = 1, onStep, inline = false, label = "Sponsored" }) {
  const { bg, fg } = useColor();
  const { creative: c, advertiser } = campaign;
  const name = advertiser?.name ?? "TetyHub";
  return (
    <div className={`thm ${inline ? "thm--static" : ""}`} style={{ ...themeVars(c.theme), background: bg.tertiary, color: fg.primary }} role="dialog" aria-modal="true" aria-label={`${name}: ${c.headline}`} tabIndex={-1}>
      <button type="button" className="thm__x" onClick={onClose} aria-label="Close"><Dismiss24Regular style={{ fontSize: 20 }} /></button>
      <div className="thm__art" key={campaign.id}>
        {!inline && <Confetti />}
        <span className="thm__glow" />
        <div className="thm__motif">
          {c.image ? <div className="thad__photo" style={{ width: "86%" }}><img src={c.image} alt="" /></div> : <Motif id={c.motif} className="thad__motif" />}
          <i className="thad__spark thad__spark--a" /><i className="thad__spark thad__spark--b" /><i className="thad__spark thad__spark--c" />
        </div>
        <div className="thm__advertiser"><span className="thad__avatar" style={{ width: 30, height: 30 }}>{advertiser?.initials ?? name.slice(0, 2)}</span>{name}</div>
      </div>
      <div className="thm__body">
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {c.badge && <span className="thad__badge" style={{ fontSize: 13.5, padding: "4px 12px" }}>{c.badge}</span>}
          <span style={{ fontSize: 12, fontWeight: 700, color: fg.tertiary }}>{label}</span>
        </div>
        <h2 className="thm__title">{c.headline || "Your headline appears here"}</h2>
        {c.body && <p className="thm__text" style={{ color: fg.secondary }}>{c.body}</p>}
        {c.price && <div style={{ fontSize: 18, fontWeight: 900 }}>{c.price}</div>}
        {c.countdown && campaign.endsAt && <Countdown to={campaign.endsAt} />}
        {c.code && (
          <button type="button" className="thm__code" onClick={() => copy(c.code)} aria-label={`Copy promo code ${c.code}`}>
            <span><small style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: fg.tertiary }}>Promo code</small><b>{c.code}</b></span>
            <span className="thm__copy">Copy</span>
          </button>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
          <button type="button" className="thm__cta" onClick={onCta}>{c.cta || "Learn more"}</button>
          <button type="button" className="thm__later" onClick={onClose} style={{ color: fg.primary }}>Maybe later</button>
        </div>
        {total > 1 && (
          <div className="thm__nav" style={{ color: fg.secondary }}>
            <button type="button" aria-label="Previous offer" onClick={() => onStep?.(-1)} style={{ border: 0, background: "none", cursor: "pointer", color: "inherit", display: "grid" }}><ChevronLeft24Regular style={{ fontSize: 18 }} /></button>
            {Array.from({ length: total }, (_, i) => <span key={i} style={{ width: i === index ? 22 : 7, height: 7, borderRadius: 4, background: i === index ? "var(--ad-cta)" : "currentColor", opacity: i === index ? 1 : 0.3, transition: "all .3s" }} />)}
            <button type="button" aria-label="Next offer" onClick={() => onStep?.(1)} style={{ border: 0, background: "none", cursor: "pointer", color: "inherit", display: "grid" }}><ChevronRight24Regular style={{ fontSize: 18 }} /></button>
            <span style={{ marginLeft: 6 }}>{index + 1} of {total}</span>
          </div>
        )}
      </div>
    </div>
  );
}
