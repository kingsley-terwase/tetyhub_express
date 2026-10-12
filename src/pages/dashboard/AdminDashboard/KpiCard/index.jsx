// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, palette, typefaces } from "@/lib/theme";
import { ArrowUp24Filled, ArrowDown24Filled } from "@fluentui/react-icons";
import SectionCard from "../SectionCard";

// KPI stat card for the overview grid. `delta` is a signed percentage.
export function KpiCard({ icon: Icon, label, value, delta, accent }) {
  const { fg, border, bg } = useColor();
  const positive = delta >= 0;
  return (
    <SectionCard sx={{ flex: 1, minWidth: 0 }}>
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: radiusTokens.sm ?? 8,
            backgroundColor: `${accent}18`,
            color: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon style={{ fontSize: 17 }} />
        </Box>
        {typeof delta === "number" && (
          <Stack
            direction="row"
            alignItems="center"
            gap={0.3}
            sx={{ color: positive ? palette.success : palette.danger }}
          >
            {positive ? (
              <ArrowUp24Filled style={{ fontSize: 12 }} />
            ) : (
              <ArrowDown24Filled style={{ fontSize: 12 }} />
            )}
            <Typography sx={{ fontSize: 11.5, fontWeight: 700 }}>
              {Math.abs(delta)}%
            </Typography>
          </Stack>
        )}
      </Stack>
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: { xs: 20, sm: 23 },
          color: fg.primary,
          mt: 1.6,
          lineHeight: 1.1,
        }}
      >
        {value}
      </Typography>
      <Typography sx={{ fontSize: 12, color: fg.tertiary, mt: 0.4 }}>
        {label}
      </Typography>
    </SectionCard>
  );
}

export default KpiCard;
