// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { TONES } from "../data";

function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  deltaTone = "success",
  fg,
  border,
  bg,
  accent,
}) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: { xs: 1.8, sm: 2.2 },
        minWidth: 0,
        backgroundColor: bg.primary,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Typography
          sx={{ fontSize: 12.5, color: fg.secondary, fontWeight: 600 }}
        >
          {label}
        </Typography>
        {Icon && (
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: radiusTokens.sm ?? 8,
              backgroundColor: `${accent}16`,
              color: accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon style={{ fontSize: 15 }} />
          </Box>
        )}
      </Stack>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: { xs: 20, sm: 23 },
          fontWeight: 800,
          color: fg.primary,
          mt: 1,
        }}
      >
        {value}
      </Typography>
      {delta && (
        <Typography
          sx={{
            fontSize: 11.5,
            color: TONES[deltaTone],
            fontWeight: 700,
            mt: 0.6,
          }}
        >
          {delta}
        </Typography>
      )}
    </Box>
  );
}

export default StatCard;
