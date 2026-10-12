// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import Content from "./Content";
import DesktopSidebar from "./DesktopSidebar";

export default function Logout({ activeSection, bg, border, fg, handleLogout, main, navigate, setActiveSection }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "2.6fr 9.4fr" },
        gap: spacingTokens.xl,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: { xs: 2, md: 3 },
      }}
    >
      {/* desktop sidebar */}
      <DesktopSidebar activeSection={activeSection} bg={bg} border={border} fg={fg} handleLogout={handleLogout} main={main} setActiveSection={setActiveSection} />
    
      {/* content */}
      <Content activeSection={activeSection} bg={bg} border={border} fg={fg} main={main} navigate={navigate} setActiveSection={setActiveSection} />
    </Box>
  );
}
