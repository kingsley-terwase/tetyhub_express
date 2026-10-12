import { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight24Regular, ChevronLeft24Regular, ChevronRight24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { SmartImage } from "@/components/market";
import { palette, radius, typefaces } from "@/lib/theme";
import { SLIDES } from "./slides";

const arrowSx = { position: "absolute", top: "50%", zIndex: 4, width: 40, height: 40, border: 0, cursor: "pointer", borderRadius: "50%", display: { xs: "none", md: "grid" }, placeItems: "center", color: "#0B1B33", backgroundColor: "rgba(255,255,255,.92)", transform: "translateY(-50%)", transition: "transform .2s", "&:hover": { transform: "translateY(-50%) scale(1.12)" } };

/** Auto-playing hero carousel with Ken-Burns photos and staggered text. */
export default function Carousel() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return undefined;
    const t = window.setInterval(() => setI((n) => (n + 1) % SLIDES.length), 5500);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} sx={{ position: "relative", overflow: "hidden", height: { xs: 280, md: 380 }, borderRadius: radius[8], color: "#fff" }}>
      {SLIDES.map((s, idx) => {
        const active = idx === i;
        return (
          <Box key={s.id} aria-hidden={!active} sx={{ position: "absolute", inset: 0, opacity: active ? 1 : 0, visibility: active ? "visible" : "hidden", transition: "opacity .8s ease, visibility .8s", background: s.background }}>
            <Box sx={{ position: "absolute", top: 0, right: 0, bottom: 0, width: { xs: "55%", md: "52%" }, clipPath: "ellipse(90% 100% at 100% 50%)", opacity: { xs: 0.45, sm: 1 } }}>
              <SmartImage src={s.image} alt="" ratio="auto" sx={{ position: "absolute", inset: 0, aspectRatio: "auto", background: "none" }} imgSx={active ? { animation: "th-ken-burns 7s ease-out forwards" } : undefined} />
            </Box>
            {active && (
              <Stack key={`t-${i}`} gap={1.5} sx={{ position: "absolute", left: { xs: 20, md: 48 }, top: "50%", transform: "translateY(-50%)", maxWidth: { xs: "80%", md: "48%" } }}>
                <Box className="th-slide-left" sx={{ alignSelf: "flex-start", px: 1.5, py: 0.4, borderRadius: radius.full, fontSize: 12, fontWeight: 900, letterSpacing: ".06em", textTransform: "uppercase", color: "#0B1B33", backgroundColor: palette.accent }}>{s.eyebrow}</Box>
                <Typography className="th-slide-left" sx={{ animationDelay: ".1s", fontFamily: typefaces.display, fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.025em", fontSize: { xs: 26, md: 42 } }}>{s.title}</Typography>
                <Typography className="th-slide-left" sx={{ animationDelay: ".2s", display: { xs: "none", sm: "block" }, fontSize: 16, lineHeight: 1.55, opacity: 0.92 }}>{s.text}</Typography>
                <Box component="button" type="button" onClick={() => navigate(s.to)} className="th-slide-left"
                  sx={{ animationDelay: ".3s", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 1, mt: 0.5, px: 3, py: 1.3, border: 0, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 15, color: "#0B1B33", backgroundColor: "#fff", boxShadow: "0 12px 28px -10px rgba(0,0,0,.5)", transition: "transform .2s", "&:hover": { transform: "translateX(4px) scale(1.03)" } }}>
                  {s.cta} <ArrowRight24Regular style={{ fontSize: 20 }} />
                </Box>
              </Stack>
            )}
          </Box>
        );
      })}

      <Box component="button" type="button" aria-label="Previous slide" onClick={() => go(i - 1)} sx={{ ...arrowSx, left: 12 }}><ChevronLeft24Regular /></Box>
      <Box component="button" type="button" aria-label="Next slide" onClick={() => go(i + 1)} sx={{ ...arrowSx, right: 12 }}><ChevronRight24Regular /></Box>

      <Stack direction="row" gap={0.75} sx={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", zIndex: 4 }}>
        {SLIDES.map((s, idx) => (
          <Box key={s.id} component="button" type="button" aria-label={`Slide ${idx + 1}`} onClick={() => go(idx)} sx={{ width: idx === i ? 28 : 10, height: 10, p: 0, border: 0, cursor: "pointer", borderRadius: 5, backgroundColor: idx === i ? "#fff" : "rgba(255,255,255,.5)", transition: "all .35s" }} />
        ))}
      </Stack>
    </Box>
  );
}
