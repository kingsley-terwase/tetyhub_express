// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { money } from "../../../../lib";

export default function Total({ border, fg, total }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ pt: 1.6, borderTop: `1px solid ${border.primary}`, mb: 2 }}
    >
      <Typography
        sx={{ fontFamily: typefaces.primary, fontSize: 15, fontWeight: 800, color: fg.primary }}
      >
        Total
      </Typography>
      <Typography
        sx={{ fontFamily: typefaces.primary, fontSize: 19, fontWeight: 800, color: fg.primary }}
      >
        {money(total)}
      </Typography>
    </Stack>
  );
}
