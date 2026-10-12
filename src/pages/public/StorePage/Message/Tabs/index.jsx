// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

export default function Tabs({ border, fg, main, setTab, tab }) {
  return (
    <Stack
      direction="row"
      gap={3}
      sx={{ borderBottom: `1px solid ${border.primary}`, mb: 3 }}
    >
      {[
        { key: "all", label: "All" },
        { key: "product", label: "Products" },
        { key: "service", label: "Services" },
        { key: "reviews", label: "Reviews" },
      ].map((t) => (
        <Typography
          key={t.key}
          onClick={() => setTab(t.key)}
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13.5,
            fontWeight: 700,
            color: tab === t.key ? main.primary : fg.tertiary,
            cursor: "pointer",
            pb: 1.2,
            borderBottom: `2px solid ${tab === t.key ? main.primary : "transparent"}`,
          }}
        >
          {t.label}
        </Typography>
      ))}
    </Stack>
  );
}
