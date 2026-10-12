// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { ShieldCheckmark24Regular } from "@fluentui/react-icons";

export default function SellerHeaderOnly({ bg, border, fg, group, main }) {
  return (
    group.sellerId !== "unknown" && (
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: 2,
          py: 1.4,
          backgroundColor: bg.secondary,
          borderBottom: `1px solid ${border.primary}`,
        }}
      >
        <Stack direction="row" alignItems="center" gap={0.8}>
          <Box
            sx={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              backgroundColor: main.primary,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: typefaces.primary,
            }}
          >
            {group.sellerName.charAt(0)}
          </Box>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 13.5,
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            {group.sellerName}
          </Typography>
          {group.sellerVerified && (
            <ShieldCheckmark24Regular
              style={{ fontSize: 15, color: main.primary }}
            />
          )}
        </Stack>
        <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
          {group.rows.length} item{group.rows.length === 1 ? "" : "s"}
        </Typography>
      </Stack>
    )
  );
}
