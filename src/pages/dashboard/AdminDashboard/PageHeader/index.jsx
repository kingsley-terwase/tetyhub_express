// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Typography, Box } from "@mui/material";
import { typefaces } from "@/lib/theme";

// Page-level header: title + optional subtitle + right-aligned action slot.
export function PageHeader({ title, subtitle, action }) {
  const { fg } = useColor();
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      alignItems={{ xs: "flex-start", sm: "center" }}
      justifyContent="space-between"
      gap={1.4}
      sx={{ mb: { xs: 2.5, md: 3.5 } }}
    >
      <Stack gap={0.4}>
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: { xs: 21, sm: 24, md: 27 },
            color: fg.primary,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: 13, color: fg.tertiary }}>
            {subtitle}
          </Typography>
        )}
      </Stack>
      {action && <Box sx={{ width: { xs: "100%", sm: "auto" } }}>{action}</Box>}
    </Stack>
  );
}

export default PageHeader;
