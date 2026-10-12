// @ts-nocheck
import { Box, Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

export default function ProductDetailPagePart2({ buyEssentialsBlock, buyExtraBlock, galleryBlock, isDesktop, keyHighlightsBlock, navAndTabsBlock }) {
  return (
    isDesktop ? (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "8fr 4fr",
          gap: spacingTokens.xl,
          px: { md: spacingTokens.xl },
          py: spacingTokens.lg,
        }}
      >
        <Box>
          {galleryBlock}
          {keyHighlightsBlock}
          {navAndTabsBlock}
        </Box>
    
        <Stack
          gap={1.2}
          sx={{
            position: "sticky",
            top: spacingTokens.lg,
            alignSelf: "flex-start",
          }}
        >
          {buyEssentialsBlock}
          {buyExtraBlock}
        </Stack>
      </Box>
    ) : (
      <Stack
        gap={spacingTokens.lg}
        sx={{ px: spacingTokens.md, py: spacingTokens.lg }}
      >
        {galleryBlock}
        {buyEssentialsBlock}
        {keyHighlightsBlock}
        {navAndTabsBlock}
        {buyExtraBlock}
      </Stack>
    )
  );
}
