// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { ArrowRepeatAll24Regular } from "@fluentui/react-icons";

export default function ReturnPolicy({ border, fg, main }) {
  return (
    <Stack direction="row" gap={1.2} sx={{ pt: 1.2 }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: radiusTokens.sm,
          border: `1px solid ${border.primary}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <ArrowRepeatAll24Regular
          style={{ fontSize: 17, color: fg.secondary }}
        />
      </Box>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            Return Policy
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 11.5,
              color: main.primary,
              fontWeight: 600,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            Details
          </Typography>
        </Stack>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 11.5, color: fg.tertiary }}
        >
          Free return within 7 days for ALL eligible items
        </Typography>
      </Box>
    </Stack>
  );
}
