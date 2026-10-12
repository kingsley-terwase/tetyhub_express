// @ts-nocheck
import { Stack, Typography, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function Field({ label, value, onChange, placeholder, icon: Icon, full, border, fg }) {
  return (
    <Stack sx={{ flex: full ? "1 1 100%" : "1 1 0%", minWidth: 0 }} gap={0.6}>
      <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary }}>{label}</Typography>
      <Stack direction="row" alignItems="center" gap={0.9} sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1, minHeight: 44 }}>
        {Icon && <Icon style={{ fontSize: 15, color: fg.tertiary, flexShrink: 0 }} />}
        <InputBase value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} sx={{ fontSize: 13, flexGrow: 1, color: fg.primary, minWidth: 0 }} />
      </Stack>
    </Stack>
  );
}

export default Field;
