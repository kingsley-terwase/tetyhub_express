import { Box, InputBase } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { PageHero } from "@/components/marketing";
import { palette, radius } from "@/lib/theme";

/** FAQ hero with a live search box. */
export default function Header({ query, setQuery }) {
  return (
    <PageHero eyebrow="Help centre" title="How can we" accent="help you today?" subtitle="Answers about orders, bookings, payments and selling on TetyHub.">
      <Box sx={{ display: "flex", alignItems: "center", mx: "auto", maxWidth: 560, height: 56, px: 2, borderRadius: radius.full, backgroundColor: "#fff", boxShadow: "0 24px 50px -20px rgba(0,0,0,.6)" }}>
        <Search24Regular style={{ fontSize: 24, color: palette.primary }} />
        <InputBase value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions…" inputProps={{ "aria-label": "Search FAQ" }} sx={{ flexGrow: 1, ml: 1.5, fontSize: 16, color: "#0B1B33" }} />
      </Box>
    </PageHero>
  );
}
