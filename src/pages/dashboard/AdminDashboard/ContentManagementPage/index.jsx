// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box } from "@mui/material";
import { PageHeader, PillTabs } from "../data";

import { BANNERS, CATEGORY_ORDER, TABS } from "./data";
import CategoryDisplayOrder from "./CategoryDisplayOrder";
import ContentManagementPagePart1 from "./ContentManagementPagePart1";
import HomepageFeatureSlots from "./HomepageFeatureSlots";

export default function ContentManagementPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("featured");
  const [banners, setBanners] = useState(BANNERS);
  const [categories, setCategories] = useState(CATEGORY_ORDER);

  const toggleBanner = (id) =>
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)),
    );

  const move = (index, dir) => {
    setCategories((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return (
    <Box>
      <PageHeader
        title="Content Management"
        subtitle="What buyers see on the storefront homepage."
      />

      <Box sx={{ mb: 2.4 }}>
        <PillTabs tabs={TABS} value={tab} onChange={setTab} />
      </Box>

      <HomepageFeatureSlots border={border} fg={fg} main={main} tab={tab} />

      <ContentManagementPagePart1 banners={banners} border={border} fg={fg} main={main} tab={tab} toggleBanner={toggleBanner} />

      <CategoryDisplayOrder border={border} categories={categories} fg={fg} move={move} tab={tab} />
    </Box>
  );
}
