// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

// PageHeader / SectionCard mirror the ones already used on the admin
// settings page. If your project already exports equivalents from a shared
// "data" module, feel free to delete these two and import those instead —
// they're included here so this package works standalone.
export function PageHeader({ title, subtitle, action, fg }) {
  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      justifyContent="space-between"
      gap={1.4}
      sx={{ mb: { xs: 2.4, md: 3 }, flexWrap: "wrap" }}
    >
      <Stack gap={0.4}>
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: { xs: 22, md: 26 },
            color: fg?.primary,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: 13, color: fg?.tertiary }}>
            {subtitle}
          </Typography>
        )}
      </Stack>
      {action}
    </Stack>
  );
}

export default PageHeader;
