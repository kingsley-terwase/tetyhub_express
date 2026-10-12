// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function EmptyState({
  icon: Icon,
  title,
  subtitle,
  action,
  fg,
  border,
}) {
  return (
    <Stack
      alignItems="center"
      textAlign="center"
      gap={1}
      sx={{
        py: 6,
        px: 3,
        border: `1px dashed ${border.primary}`,
        borderRadius: radiusTokens.md,
      }}
    >
      {Icon && <Icon style={{ fontSize: 30, color: fg.tertiary }} />}
      <Typography sx={{ fontSize: 14.5, fontWeight: 700, color: fg.primary }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, maxWidth: 320 }}>
          {subtitle}
        </Typography>
      )}
      {action}
    </Stack>
  );
}

export default EmptyState;
