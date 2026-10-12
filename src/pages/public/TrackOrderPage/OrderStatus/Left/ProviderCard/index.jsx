// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces, palette } from "@/lib/theme";
import { fadeUp, PROVIDER } from "../../../data";
import { ShieldCheckmark24Regular, Star24Filled, Chat24Regular, Call24Regular } from "@fluentui/react-icons";
import IconCircle from "../../../IconCircle";

export default function ProviderCard({ border, fg, main, setShowCall, setShowMessage }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        animation: `${fadeUp} 0.35s ease-out 0.05s both`,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15,
          fontWeight: 800,
          color: fg.primary,
          mb: 2,
        }}
      >
        Your provider
      </Typography>
      <Stack direction="row" alignItems="center" gap={1.4}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            backgroundColor: main.primary,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          {PROVIDER.name.charAt(0)}
        </Box>
        <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="center" gap={0.6}>
            <Typography
              sx={{ fontSize: 14.5, fontWeight: 700, color: fg.primary }}
            >
              {PROVIDER.name}
            </Typography>
            <ShieldCheckmark24Regular
              style={{ fontSize: 15, color: main.primary }}
            />
          </Stack>
          <Stack direction="row" alignItems="center" gap={0.4}>
            {[...Array(5)].map((_, i) => (
              <Star24Filled
                key={i}
                style={{ fontSize: 12, color: palette.warning }}
              />
            ))}
            <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
              (167)
            </Typography>
          </Stack>
        </Stack>
        <Stack direction="row" gap={1}>
          <IconCircle
            icon={Chat24Regular}
            onClick={() => setShowMessage(true)}
            main={main}
            border={border}
          />
          <IconCircle
            icon={Call24Regular}
            onClick={() => setShowCall(true)}
            main={main}
            border={border}
          />
        </Stack>
      </Stack>
    </Box>
  );
}
