// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";
import ProductInfoSidebarNav from "../ProductInfoSidebarnav";
import ProductInfoTabs from "../ProductInfoTab";
import { MOCK_REVIEWS, MOCK_RATING_BREAKDOWN } from "../data";

export default function NavAndTabsBlock({ PRODUCT, activeTab, bg, border, fg, main, setActiveTab }) {
  return (
    <Box sx={{ mt: spacingTokens.md }}>
      <ProductInfoSidebarNav
        activeTab={activeTab}
        onSelect={setActiveTab}
        fg={fg}
        border={border}
        main={main}
        bg={bg}
      />
      <ProductInfoTabs
        product={{
          ...PRODUCT,
          // ProductInfoTabs likely expects `descriptionSections` /
          // `reviews` / `ratingBreakdown` — real API only gives a flat
          // description string and no reviews at all. Pass through what's
          // real and the mocks for what isn't, until those endpoints exist.
          descriptionSections: [
            {
              heading: PRODUCT.name,
              body: PRODUCT.description || PRODUCT.shortDescription || "",
            },
          ],
          reviews: MOCK_REVIEWS,
          ratingBreakdown: MOCK_RATING_BREAKDOWN,
        }}
        activeTab={activeTab}
        border={border}
        fg={fg}
        main={main}
        bg={bg}
      />
    </Box>
  );
}
