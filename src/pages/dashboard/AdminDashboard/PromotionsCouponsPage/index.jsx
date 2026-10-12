// @ts-nocheck

import { Box } from "@mui/material";

import { usePromotionsCouponsPage } from "./usePromotionsCouponsPage";
import Used from "./Used";
import PromotionsCouponsPagePart2 from "./PromotionsCouponsPagePart2";
import CreateANew from "./CreateANew";
import PromotionsCouponsPagePart1 from "./PromotionsCouponsPagePart1";
import NewCoupon from "./NewCoupon";

export default function PromotionsCouponsPage() {
  const { border, counts, coupons, fg, filtered, main, query, setQuery, setShowForm, setTab, showForm, tab, toggleStatus } = usePromotionsCouponsPage();

  return (
    <Box>
      <NewCoupon main={main} setShowForm={setShowForm} />

      <PromotionsCouponsPagePart1 counts={counts} coupons={coupons} />

      <CreateANew border={border} fg={fg} main={main} showForm={showForm} />

      <PromotionsCouponsPagePart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Used fg={fg} filtered={filtered} tab={tab} toggleStatus={toggleStatus} />
    </Box>
  );
}
