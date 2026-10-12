// @ts-nocheck
import { Stack } from "@mui/material";
import { TYPES } from "../data";
import { radiusTokens } from "@/lib/theme";

export default function ListingFormModalPart1({ border, fg, form, main, setForm }) {
  return (
    <Stack direction="row" gap={0.8} sx={{ mb: 1.8 }}>
      {TYPES.map((t) => {
        const active = form.type === t;
        return (
          <Stack
            key={t}
            onClick={() => setForm({ ...form, type: t })}
            alignItems="center"
            sx={{
              flex: 1,
              py: 1,
              borderRadius: radiusTokens.sm ?? 8,
              border: `1.5px solid ${active ? main.primary : border.primary}`,
              color: active ? main.primary : fg.secondary,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {t}
          </Stack>
        );
      })}
    </Stack>
  );
}
