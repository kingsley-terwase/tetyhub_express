// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { alpha } from "@/config/brand";
import { palette } from "@/lib/theme";
import { Dismiss24Regular } from "@fluentui/react-icons";
import { STAGES, pulse } from "../../../../data";

export default function ThisBookingWas({ bg, border, cancelled, fg, main, stageIndex }) {
  return (
    cancelled ? (
      <Stack direction="row" gap={1.4} alignItems="flex-start">
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            backgroundColor: alpha(palette.danger, 0.1),
            color: palette.danger,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Dismiss24Regular style={{ fontSize: 16 }} />
        </Box>
        <Stack>
          <Typography
            sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
          >
            This booking was cancelled
          </Typography>
          <Typography
            sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.4 }}
          >
            Refunds to your original payment method take 3–5 business
            days. Contact support if you don't see it by then.
          </Typography>
        </Stack>
      </Stack>
    ) : (
      <Stack direction="row" alignItems="flex-start">
        {STAGES.map((stage, i) => {
          const done = i < stageIndex;
          const current = i === stageIndex;
          return (
            <Box
              key={stage.key}
              sx={{
                flex: 1,
                position: "relative",
                textAlign: "center",
              }}
            >
              {i > 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 15,
                    left: "-50%",
                    width: "100%",
                    height: 2,
                    backgroundColor:
                      i <= stageIndex ? main.primary : border.primary,
                    zIndex: 0,
                  }}
                />
              )}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  width: 30,
                  height: 30,
                  mx: "auto",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor:
                    done || current ? main.primary : bg.primary,
                  color: done || current ? "#fff" : fg.tertiary,
                  border: `2px solid ${done || current ? main.primary : border.primary}`,
                  animation: current
                    ? `${pulse} 1.6s ease-out infinite`
                    : "none",
                }}
              >
                {done ? "✓" : i + 1}
              </Box>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: current ? 700 : 600,
                  color: done || current ? fg.primary : fg.tertiary,
                  mt: 1,
                }}
              >
                {stage.label}
              </Typography>
              <Typography
                sx={{ fontSize: 10.5, color: fg.tertiary, mt: 0.2 }}
              >
                {stage.stamp || (current ? "In progress" : "—")}
              </Typography>
            </Box>
          );
        })}
      </Stack>
    )
  );
}
