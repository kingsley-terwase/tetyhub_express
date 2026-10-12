// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { fadeUp, TIMELINE } from "../../data";
import { Calendar24Regular } from "@fluentui/react-icons";

export default function LeftTimeline({ bg, border, fg, main, schedule }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        animation: `${fadeUp} 0.4s ease-out both`,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15,
          fontWeight: 800,
          color: fg.primary,
          mb: 2.5,
        }}
      >
        What happens next
      </Typography>
      <Stack gap={0}>
        {TIMELINE.map((step, i) => (
          <Stack key={step.key} direction="row" gap={1.6}>
            <Stack alignItems="center" sx={{ flexShrink: 0 }}>
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  backgroundColor: i === 0 ? main.primary : "transparent",
                  color: i === 0 ? "#fff" : fg.tertiary,
                  border: `1.5px solid ${i === 0 ? main.primary : border.primary}`,
                }}
              >
                {i === 0 ? "✓" : i + 1}
              </Box>
              {i < TIMELINE.length - 1 && (
                <Box
                  sx={{
                    width: 1.5,
                    flexGrow: 1,
                    minHeight: 34,
                    backgroundColor: border.primary,
                    my: 0.4,
                  }}
                />
              )}
            </Stack>
            <Stack sx={{ pb: i < TIMELINE.length - 1 ? 2.4 : 0 }}>
              <Typography
                sx={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: fg.primary,
                  mb: 0.3,
                }}
              >
                {step.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: 12.5,
                  color: fg.secondary,
                  lineHeight: 1.5,
                }}
              >
                {step.detail}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Stack>
    
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          mt: 1,
          p: 1.6,
          backgroundColor: bg.secondary,
          borderRadius: radiusTokens.sm ?? 8,
        }}
      >
        <Calendar24Regular
          style={{ fontSize: 17, color: main.primary, flexShrink: 0 }}
        />
        <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
          Scheduled for <b>{schedule.date}</b> at <b>{schedule.time}</b>
        </Typography>
      </Stack>
    </Box>
  );
}
