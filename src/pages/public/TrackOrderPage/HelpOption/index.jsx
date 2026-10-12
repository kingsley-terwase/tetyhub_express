// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { ArrowRight24Regular } from "@fluentui/react-icons";

function HelpOption({ icon: Icon, label, onClick, border, fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      onClick={onClick}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.6,
        py: 1.2,
        cursor: "pointer",
        "&:hover": { borderColor: main.primary },
      }}
    >
      <Stack direction="row" alignItems="center" gap={1.1}>
        <Icon style={{ fontSize: 18, color: main.primary }} />
        <Typography sx={{ fontSize: 13, fontWeight: 600, color: fg.primary }}>
          {label}
        </Typography>
      </Stack>
      <ArrowRight24Regular style={{ fontSize: 15, color: fg.tertiary }} />
    </Stack>
  );
}

export default HelpOption;
