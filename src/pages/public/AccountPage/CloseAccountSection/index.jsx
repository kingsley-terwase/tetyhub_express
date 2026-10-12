// @ts-nocheck
import { useState } from "react";
import { Box } from "@mui/material";

import SectionHeader from "../SectionHeader";
import AreYouAbsolutely from "./AreYouAbsolutely";
import CloseMyAccount from "./CloseMyAccount";
import IUnderstandThis from "./IUnderstandThis";
import ThisCanT from "./ThisCanT";

function CloseAccountSection({ bg, fg, border, main }) {
  const [confirmed, setConfirmed] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <Box>
      <SectionHeader
        title="Close Account"
        subtitle="Permanently delete your TetyHub account."
        fg={fg}
      />
      <ThisCanT />

      <IUnderstandThis border={border} confirmed={confirmed} fg={fg} setConfirmed={setConfirmed} />

      <CloseMyAccount border={border} confirmed={confirmed} setShowModal={setShowModal} />

      <AreYouAbsolutely border={border} fg={fg} setShowModal={setShowModal} showModal={showModal} />
    </Box>
  );
}

export default CloseAccountSection;
