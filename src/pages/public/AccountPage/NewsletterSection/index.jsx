// @ts-nocheck
import { useState } from "react";
import { Box } from "@mui/material";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";
import TogglePreference from "../TogglePreference";

function NewsletterSection({ bg, fg, border, main }) {
  const [prefs, setPrefs] = useState({
    orders: true,
    promos: true,
    recs: false,
    priceDrops: true,
  });

  return (
    <Box>
      <SectionHeader
        title="Newsletter Preferences"
        subtitle="Choose what TetyHub emails you about."
        fg={fg}
      />
      <SectionCard border={border} bg={bg}>
        <TogglePreference
          label="Order updates"
          description="Confirmations, delivery status, and receipts."
          checked={prefs.orders}
          onChange={(v) => setPrefs({ ...prefs, orders: v })}
          border={border}
          fg={fg}
          main={main}
        />
        <TogglePreference
          label="Promotions & offers"
          description="Sales, discount codes, and seasonal campaigns."
          checked={prefs.promos}
          onChange={(v) => setPrefs({ ...prefs, promos: v })}
          border={border}
          fg={fg}
          main={main}
        />
        <TogglePreference
          label="Product recommendations"
          description="Picks based on your browsing and order history."
          checked={prefs.recs}
          onChange={(v) => setPrefs({ ...prefs, recs: v })}
          border={border}
          fg={fg}
          main={main}
        />
        <Box sx={{ borderBottom: "none !important" }}>
          <TogglePreference
            label="Price drop alerts"
            description="When wishlist items go on sale."
            checked={prefs.priceDrops}
            onChange={(v) => setPrefs({ ...prefs, priceDrops: v })}
            border={{ primary: "transparent" }}
            fg={fg}
            main={main}
          />
        </Box>
      </SectionCard>
    </Box>
  );
}

export default NewsletterSection;
