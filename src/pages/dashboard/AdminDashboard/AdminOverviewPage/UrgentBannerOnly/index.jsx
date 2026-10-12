// @ts-nocheck
import { PENDING_SELLERS, FLAGGED_LISTINGS } from "../data";
import { Box, Typography } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";
import { Warning24Regular } from "@fluentui/react-icons";

export default function UrgentBannerOnly({ fg, navigate }) {
  return (
    (PENDING_SELLERS.length > 0 || FLAGGED_LISTINGS.length > 0) && (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.4,
          border: "1px solid rgba(240,177,0,0.35)",
          backgroundColor: "rgba(240,177,0,0.08)",
          borderRadius: radiusTokens.md,
          px: { xs: 1.6, sm: 2.2 },
          py: 1.4,
          mb: { xs: 2.5, md: 3 },
          flexWrap: "wrap",
        }}
      >
        <Warning24Regular
          style={{ fontSize: 20, color: palette.warning, flexShrink: 0 }}
        />
        <Typography sx={{ fontSize: 13, color: fg.primary, flexGrow: 1 }}>
          <b>{PENDING_SELLERS.length} seller applications</b> and{" "}
          <b>{FLAGGED_LISTINGS.length} flagged listings</b> are waiting on
          review.
        </Typography>
        <Typography
          onClick={() => navigate("/dashboard/admin/seller-approvals")}
          sx={{
            fontSize: 12.5,
            fontWeight: 700,
            color: palette.warning,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          Review now →
        </Typography>
      </Box>
    )
  );
}
