import { Box, InputBase, Stack } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { PageHero } from "@/components/marketing";
import { palette, radius, typefaces } from "@/lib/theme";
import { SERVICE_CATEGORIES } from "./data";

/** Animated hero with live search and one-tap category chips. */
export default function ServicesHero({ query, onQuery, category, onCategory }) {
  return (
    <PageHero eyebrow="Book a pro" title="Find the right pro," accent="book in minutes." subtitle="Verified providers, fixed prices and your money protected until the job is done.">
      <Stack alignItems="center" gap={3}>
        <Box sx={{ display: "flex", alignItems: "center", width: "100%", maxWidth: 640, height: 56, px: 2, borderRadius: radius.full, backgroundColor: "#fff", boxShadow: "0 24px 50px -20px rgba(0,0,0,.6)" }}>
          <Search24Regular style={{ fontSize: 24, color: palette.primary }} />
          <InputBase value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Try “deep cleaning”, “logo design” or “phone repair”" inputProps={{ "aria-label": "Search services" }} sx={{ flexGrow: 1, ml: 1.5, fontSize: 16, color: "#0B1B33" }} />
        </Box>
        <Box className="th-hide-scroll" sx={{ display: "flex", gap: 1, maxWidth: "100%", overflowX: "auto", pb: 0.5 }}>
          {[{ id: "all", label: "All", icon: null }, ...SERVICE_CATEGORIES].map((c) => {
            const on = c.id === category;
            const Icon = c.icon;
            return (
              <Box key={c.id} component="button" type="button" onClick={() => onCategory(c.id)}
                sx={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 0.75, px: 1.75, py: 0.9, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: on ? "#0B1B33" : "#fff", backgroundColor: on ? palette.accent : "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.28)", transition: "all .2s", "&:hover": { transform: "translateY(-3px)", backgroundColor: on ? palette.accent : "rgba(255,255,255,.26)" } }}>
                {Icon && <Icon style={{ fontSize: 18 }} />}{c.label}
              </Box>
            );
          })}
        </Box>
      </Stack>
    </PageHero>
  );
}
