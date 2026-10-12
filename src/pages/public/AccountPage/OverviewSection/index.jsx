// @ts-nocheck
import { Box, Typography } from "@mui/material";

import { typefaces } from "@/lib/theme";

import SectionHeader from "../SectionHeader";
import { USER } from "../data";

import OverviewSectionPart2 from "./OverviewSectionPart2";
import AccountDetails from "./AccountDetails";
import OverviewSectionPart1 from "./OverviewSectionPart1";

/* ------------------------------ sections ------------------------------ */

function OverviewSection({ navigate, setActiveSection, bg, fg, border, main }) {
  return (
    <Box>
      <SectionHeader
        title={`Hi, ${USER.name.split(" ")[0]} 👋`}
        subtitle="Here's what's happening with your account."
        fg={fg}
      />

      <OverviewSectionPart1 border={border} fg={fg} main={main} setActiveSection={setActiveSection} />

      <AccountDetails bg={bg} border={border} fg={fg} main={main} setActiveSection={setActiveSection} />

      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15,
          fontWeight: 800,
          color: fg.primary,
          mb: 1.6,
        }}
      >
        Recommended for you
      </Typography>
      <OverviewSectionPart2 />
    </Box>
  );
}

export default OverviewSection;
