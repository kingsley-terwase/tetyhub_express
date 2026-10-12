// @ts-nocheck
import { Box } from "@mui/material";

import Newsletter from "./Newsletter";
import TetyhubWallet from "./TetyhubWallet";
import DefaultAddress from "./DefaultAddress";
import AccountDetailsX from "./AccountDetailsX";

export default function AccountDetails({ bg, border, fg, main, setActiveSection }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
        gap: 1.4,
        mb: 3,
      }}
    >
      <AccountDetailsX bg={bg} border={border} fg={fg} main={main} setActiveSection={setActiveSection} />
    
      <DefaultAddress bg={bg} border={border} fg={fg} main={main} setActiveSection={setActiveSection} />
    
      <TetyhubWallet bg={bg} border={border} fg={fg} main={main} />
    
      <Newsletter bg={bg} border={border} fg={fg} main={main} setActiveSection={setActiveSection} />
    </Box>
  );
}
