// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { CATEGORIES } from "../data";

export default function Category({ border, fg, form, main, setForm }) {
  return (
    <Stack gap={0.6} sx={{ mb: 1.6 }}>
      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
        Category
      </Typography>
      <Stack direction="row" gap={0.8} flexWrap="wrap">
        {CATEGORIES.map((c) => {
          const active = form.category === c;
          return (
            <Stack
              key={c}
              onClick={() => setForm({ ...form, category: c })}
              sx={{
                px: 1.3,
                py: 0.6,
                borderRadius: 999,
                border: `1px solid ${active ? main.primary : border.primary}`,
                color: active ? main.primary : fg.secondary,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {c}
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
}
