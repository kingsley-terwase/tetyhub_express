// @ts-nocheck
import { SectionCard } from "../../../data";
import { Typography, Stack, Box } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";
import { ACTIVITY } from "../../data";

export default function RecentActivity({ border, fg }) {
  return (
    <SectionCard sx={{ flex: { lg: "1 1 38%" }, minWidth: 0 }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontWeight: 800,
          fontSize: 15,
          color: fg.primary,
          mb: 1.8,
        }}
      >
        Recent activity
      </Typography>
      <Stack gap={1.6}>
        {ACTIVITY.map((a, i) => (
          <Stack
            key={a.id}
            direction="row"
            gap={1.2}
            alignItems="flex-start"
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                pt: 0.4,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor:
                    a.tone === "approved"
                      ? palette.success
                      : a.tone === "rejected" || a.tone === "flagged"
                        ? palette.danger
                        : palette.warning,
                  flexShrink: 0,
                }}
              />
              {i < ACTIVITY.length - 1 && (
                <Box
                  sx={{
                    width: "1px",
                    flexGrow: 1,
                    minHeight: 20,
                    backgroundColor: border.primary,
                    mt: 0.4,
                  }}
                />
              )}
            </Box>
            <Stack sx={{ pb: 0.2 }}>
              <Typography
                sx={{ fontSize: 12.5, color: fg.primary, lineHeight: 1.4 }}
              >
                {a.text}
              </Typography>
              <Typography
                sx={{ fontSize: 11, color: fg.tertiary, mt: 0.2 }}
              >
                {a.time}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Stack>
    </SectionCard>
  );
}
