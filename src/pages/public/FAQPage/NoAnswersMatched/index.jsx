// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import SupportCta from "./SupportCta";
import Results from "./Results";
import CategoryTabs from "./CategoryTabs";

export default function NoAnswersMatched({ activeCategory, bg, border, fg, filtered, main, navigate, openIndex, query, setActiveCategory, setOpenIndex }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 6, md: 8 },
        maxWidth: 720,
        mx: "auto",
      }}
    >
      {/* category tabs */}
      <CategoryTabs activeCategory={activeCategory} border={border} fg={fg} main={main} query={query} setActiveCategory={setActiveCategory} setOpenIndex={setOpenIndex} />
    
      {/* results */}
      <Results border={border} fg={fg} filtered={filtered} openIndex={openIndex} query={query} setOpenIndex={setOpenIndex} />
    
      {/* support cta */}
      <SupportCta bg={bg} border={border} fg={fg} main={main} navigate={navigate} />
    </Box>
  );
}
