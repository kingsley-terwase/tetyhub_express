// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box } from "@mui/material";
import { PageHeader } from "../SellerUi";

import BoostListingModal from "../Modal/BoostListingModal";
import { LISTINGS } from "./data";
import Views from "./Views";
import Listing from "./Listing";

export default function PromotionsPage() {
  const { fg, bg, border, main } = useColor();
  const [listings, setListings] = useState(LISTINGS);
  const [boosting, setBoosting] = useState(null);

  const confirmBoost = (listing, plan) => {
    setListings((ls) =>
      ls.map((l) =>
        l.id === listing.id
          ? { ...l, boosted: true, endsIn: `${plan.label} left` }
          : l,
      ),
    );
  };

  const activeBoosts = listings.filter((l) => l.boosted).length;

  return (
    <Box>
      <PageHeader
        title="Promotions"
        subtitle="Boost a listing so more buyers see it first."
        fg={fg}
      />

      <Listing activeBoosts={activeBoosts} border={border} fg={fg} main={main} />

      <Views border={border} fg={fg} listings={listings} main={main} setBoosting={setBoosting} />

      <BoostListingModal
        open={Boolean(boosting)}
        onClose={() => setBoosting(null)}
        listing={boosting}
        onConfirm={confirmBoost}
        fg={fg}
        bg={bg}
        border={border}
        main={main}
      />
    </Box>
  );
}
