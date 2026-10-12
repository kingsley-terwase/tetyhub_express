// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { fadeUp } from "../../../data";
import { Warning24Regular, QuestionCircle24Regular } from "@fluentui/react-icons";

export default function Help({ fg, main, setShowHelp }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      onClick={() => setShowHelp(true)}
      sx={{
        border: `1px dashed ${main.primary}`,
        borderRadius: radiusTokens.md,
        px: 2,
        py: 1.6,
        cursor: "pointer",
        animation: `${fadeUp} 0.35s ease-out 0.15s both`,
      }}
    >
      <Stack direction="row" alignItems="center" gap={1.1}>
        <Warning24Regular style={{ fontSize: 18, color: fg.secondary }} />
        <Typography sx={{ fontSize: 13, color: fg.secondary }}>
          Problem with this order?
        </Typography>
      </Stack>
      <Stack direction="row" alignItems="center" gap={0.4}>
        <QuestionCircle24Regular
          style={{ fontSize: 15, color: main.primary }}
        />
        <Typography
          sx={{ fontSize: 12.5, fontWeight: 700, color: main.primary }}
        >
          Get help
        </Typography>
      </Stack>
    </Stack>
  );
}
