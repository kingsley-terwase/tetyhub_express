// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

export default function ProductNotFound({ fg, main, navigate }) {
  return (
    <Stack alignItems="center" gap={1} sx={{ py: 12 }}>
      <Typography
        sx={{ fontFamily: typefaces.primary, fontSize: 16, fontWeight: 700, color: fg.primary }}
      >
        Product not found
      </Typography>
      <Typography
        onClick={() => navigate("/")}
        sx={{ fontFamily: typefaces.primary, fontSize: 13, color: main.primary, cursor: "pointer" }}
      >
        Back to home
      </Typography>
    </Stack>
  );
}
