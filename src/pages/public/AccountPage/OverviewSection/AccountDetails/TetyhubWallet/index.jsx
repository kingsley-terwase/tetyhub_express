// @ts-nocheck
import SectionCard from "../../../SectionCard";
import { Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

export default function TetyhubWallet({ bg, border, fg, main }) {
  return (
    <SectionCard border={border} bg={bg}>
      <Typography
        sx={{
          fontSize: 11.5,
          fontWeight: 700,
          color: fg.tertiary,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          mb: 1.2,
        }}
      >
        TetyHub Wallet
      </Typography>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 22,
          fontWeight: 800,
          color: fg.primary,
        }}
      >
        ₦0.00
      </Typography>
      <Typography
        sx={{
          fontSize: 12,
          color: main.primary,
          fontWeight: 700,
          mt: 0.6,
          cursor: "pointer",
        }}
      >
        View transaction history
      </Typography>
    </SectionCard>
  );
}
