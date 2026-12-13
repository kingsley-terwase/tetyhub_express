import { themeVars } from "@/services/ads/themes";
import Motif from "./Motif";

/**
 * One ad, drawn in any format. Pure presentation: pass a creative + advertiser + format.
 * `onClick` makes it a link (omit it for previews). Layout adapts to the width it is given.
 */
export default function AdCreative({ creative, advertiser, format = "leaderboard", onClick, tagLabel = "Sponsored", className = "", style }) {
  const vars = themeVars(creative.theme);
  const name = advertiser?.name ?? "TetyHub";

  if (format === "strip") {
    return (
      <div className={`thad-strip ${className}`} style={{ ...vars, ...style }} onClick={onClick} role={onClick ? "link" : undefined}>
        <span className="thad-strip__tag">Ad</span>
        <span>{creative.badge ? <b>{creative.badge} · </b> : null}{creative.headline || "Your message here"}</span>
        {creative.cta && <u>{creative.cta}</u>}
      </div>
    );
  }

  const key = (e) => { if (onClick && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onClick(e); } };
  return (
    <div
      className={`thad thad--${format} ${onClick ? "" : "thad--static"} ${className}`}
      style={{ ...vars, ...style }}
      onClick={onClick}
      onKeyDown={key}
      role={onClick ? "link" : "group"}
      tabIndex={onClick ? 0 : undefined}
      aria-label={`Sponsored: ${name}. ${creative.headline}`}
    >
      <div className="thad__in">
        <span className="thad__glow" />
        <div className="thad__art">
          <i className="thad__spark thad__spark--a" /><i className="thad__spark thad__spark--b" /><i className="thad__spark thad__spark--c" />
          {creative.image ? <div className="thad__photo"><img src={creative.image} alt="" /></div> : <Motif id={creative.motif} className="thad__motif" />}
        </div>
        <div className="thad__copy">
          <div className="thad__row">
            <span className="thad__avatar">{advertiser?.initials ?? name.slice(0, 2).toUpperCase()}</span>
            <span className="thad__brand">{name}</span>
            {creative.badge && <span className="thad__badge">{creative.badge}</span>}
          </div>
          <h3 className="thad__title">{creative.headline || "Your headline appears here"}</h3>
          {creative.body && <p className="thad__text">{creative.body}</p>}
        </div>
        {creative.cta && <span className="thad__cta">{creative.cta}{creative.price && <em className="thad__price">{creative.price}</em>}</span>}
      </div>
      <span className="thad__tag">{tagLabel}</span>
    </div>
  );
}
