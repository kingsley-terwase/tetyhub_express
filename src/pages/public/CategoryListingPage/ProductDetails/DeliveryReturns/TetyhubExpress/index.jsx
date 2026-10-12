// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { Flash20Filled } from "@fluentui/react-icons";
import { typefaces } from "@/lib/theme";

export default function TetyhubExpress({ fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={0.6}
      flexWrap="wrap"
      sx={{ mb: 1.2 }}
    >
      <Flash20Filled style={{ fontSize: 13, color: main.primary }} />
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 10,
          fontWeight: 700,
          color: main.primary,
        }}
      >
        TetyHub Express
      </Typography>
      <Typography
        sx={{ fontFamily: typefaces.primary, fontSize: 11, color: fg.tertiary }}
      >
        — delivered faster, pay on delivery, cash or bank transfer.
      </Typography>
    </Stack>
  );
}
