// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Megaphone24Regular } from "@fluentui/react-icons";

export default function Listing({ activeBoosts, border, fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1.4}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: { xs: 2, sm: 2.4 },
        mb: { xs: 2.4, md: 3 },
        background: `linear-gradient(135deg, ${main.primary}12, transparent)`,
      }}
    >
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          backgroundColor: `${main.primary}1c`,
          color: main.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Megaphone24Regular style={{ fontSize: 20 }} />
      </Box>
      <Stack sx={{ minWidth: 0 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 800, color: fg.primary }}>
          {activeBoosts} listing{activeBoosts === 1 ? "" : "s"} currently
          boosted
        </Typography>
        <Typography sx={{ fontSize: 12, color: fg.secondary }}>
          Boosted listings show up higher in search and category pages.
        </Typography>
      </Stack>
    </Stack>
  );
}
