// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { ArrowRight24Regular } from "@fluentui/react-icons";

function ActionRow({ icon: Icon, label, onClick, border, fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      onClick={onClick}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        px: 1.8,
        py: 1.3,
        cursor: "pointer",
        transition: "border-color 0.15s ease",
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

export default ActionRow;
