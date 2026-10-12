import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Container, Reveal, SectionHeading } from "@/components/brand";
import { CtaBand, EarningsCalculator, FaqList, PageHero, StepCards } from "@/components/marketing";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import { FACTS, RULES, SELL_FAQ, STEPS } from "./data";
import Perks from "./Perks";

export default function SellPage() {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  return (
    <Box sx={{ overflowX: "hidden" }}>
      <PageHero eyebrow="Sell on TetyHub" title="Turn your skills and stock into" accent="steady income." subtitle="Open your store free. Get found by buyers, get paid through escrow and keep more of what you earn.">
        <Box component="button" type="button" onClick={() => navigate("/register")} sx={{ px: 4, py: 1.6, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 16, color: "#0B1B33", backgroundColor: palette.accent, transition: "transform .2s", "&:hover": { transform: "translateY(-3px) scale(1.04)" } }}>Apply to sell</Box>
      </PageHero>

      <Container sx={{ pt: 6 }}>
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" } }}>
          {FACTS.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} delay={i * 70}>
              <Box className="th-lift" sx={{ p: 2.5, textAlign: "center", borderRadius: radius[8], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary }}>
                <Icon style={{ fontSize: 28, color: palette.accent }} />
                <Typography sx={{ mt: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 28, color: fg.primary }}>{value}</Typography>
                <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{label}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>

      <Container sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={{ display: "grid", gap: { xs: 5, lg: 8 }, alignItems: "center", gridTemplateColumns: { xs: "1fr", lg: "1fr 0.9fr" } }}>
          <Box><SectionHeading sx={{ mb: 3 }} eyebrow="Why sellers love it" title="You earn. We earn. Simple." /><Perks /></Box>
          <Reveal delay={120}><EarningsCalculator /></Reveal>
        </Box>
      </Container>

      <Box sx={{ backgroundColor: bg.secondary, py: { xs: 7, md: 10 } }}>
        <Container>
          <SectionHeading eyebrow="Getting approved" title="Verified lightly, but properly." subtitle="Every application is reviewed by a person." />
          <StepCards steps={STEPS} columns={5} />
        </Container>
      </Box>

      <Container sx={{ py: { xs: 7, md: 10 } }}>
        <SectionHeading eyebrow="Ground rules" title="Simple rules that protect everyone." />
        <StepCards steps={RULES} columns={4} />
      </Container>

      <Container sx={{ maxWidth: 860, pb: 4 }}><SectionHeading align="center" eyebrow="FAQ" title="Seller questions" /><FaqList items={SELL_FAQ} /></Container>
      <CtaBand title="Start selling today" text="It takes a few minutes to apply — and nothing to join." actions={[{ label: "Apply to sell", to: "/register", primary: true }, { label: "How it works", to: "/how-it-works" }]} />
    </Box>
  );
}
