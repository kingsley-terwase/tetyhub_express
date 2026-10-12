// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";

import TheMarketplaceFor from "./TheMarketplaceFor";
import HeaderRowWordmark from "./HeaderRowWordmark";
import AuthLeftPanelPart1 from "./AuthLeftPanelPart1";

export default function AuthLeftPanel() {
  const { main } = useColor();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: "relative",
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        minHeight: "100vh",
        width: "45%",
        p: 4,
        overflow: "hidden",
        backgroundColor: "#070A12",
      }}
    >
      <AuthLeftPanelPart1 main={main} />
      <HeaderRowWordmark main={main} navigate={navigate} />

      <TheMarketplaceFor />
    </Box>
  );
}
