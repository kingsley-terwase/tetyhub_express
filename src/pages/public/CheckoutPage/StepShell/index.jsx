// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { Edit24Regular } from "@fluentui/react-icons";
import { fadeUp } from "../data";

function StepShell({ number, title, complete, editing, onChangeClick, hideChange, disabled, children, border, fg, main }) {
  return (
    <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, p: { xs: 1.6, sm: spacingTokens.md ?? 2 }, opacity: disabled ? 0.55 : 1, animation: `${fadeUp} 0.3s ease-out both` }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: editing || !complete ? 1.8 : 0.6, flexWrap: "wrap", gap: 0.8, minWidth: 0 }}>
        <Stack direction="row" alignItems="center" gap={1} sx={{ minWidth: 0 }}>
          <Box sx={{ width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, backgroundColor: complete ? main.primary : "transparent", color: complete ? "#fff" : fg.tertiary, border: `1.5px solid ${complete ? main.primary : border.primary}`, fontSize: 12, fontWeight: 700 }}>
            {complete && !editing ? "✓" : number}
          </Box>
          <Typography sx={{ fontFamily: typefaces.primary, fontSize: { xs: 12.5, sm: 14 }, fontWeight: 700, color: fg.primary, lineHeight: 1.3 }}>
            {title.toUpperCase()}
          </Typography>
        </Stack>
        {complete && !editing && !hideChange && (
          <Stack direction="row" alignItems="center" gap={0.4} onClick={onChangeClick} sx={{ cursor: "pointer", flexShrink: 0 }}>
            <Edit24Regular style={{ fontSize: 14, color: main.primary }} />
            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: main.primary }}>Change</Typography>
          </Stack>
        )}
      </Stack>
      {children}
    </Box>
  );
}

export default StepShell;
