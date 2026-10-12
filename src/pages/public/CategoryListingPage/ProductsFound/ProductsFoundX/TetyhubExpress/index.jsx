// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Flash20Filled, ChevronDown16Regular } from "@fluentui/react-icons";

export default function TetyhubExpress({ border, fg, main }) {
  return (
    <Stack direction="row" gap={1} sx={{ mb: 3 }}>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.4}
        sx={{
          px: 1.1,
          py: 0.35,
          borderRadius: radiusTokens.full ?? 999,
          border: `1px solid ${main.primary}`,
          cursor: "pointer",
        }}
      >
        <Flash20Filled style={{ fontSize: 12, color: main.primary }} />
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: { xs: 7, md: 11.5 },
            fontWeight: 700,
            color: main.primary,
          }}
        >
          TetyHub Express
        </Typography>
      </Stack>
      {["Brand", "Price"].map((f) => (
        <Stack
          key={f}
          direction="row"
          alignItems="center"
          gap={0.3}
          sx={{
            px: 1.1,
            py: 0.35,
            borderRadius: radiusTokens.full ?? 999,
            border: `1px solid ${border.primary}`,
            cursor: "pointer",
            "&:hover": { borderColor: main.primary },
          }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 11.5,
              fontWeight: 600,
              color: fg.secondary,
            }}
          >
            {f}
          </Typography>
          <ChevronDown16Regular
            style={{ fontSize: 12, color: fg.tertiary }}
          />
        </Stack>
      ))}
    </Stack>
  );
}
