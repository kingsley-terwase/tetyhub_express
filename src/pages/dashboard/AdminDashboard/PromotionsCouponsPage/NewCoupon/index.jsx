// @ts-nocheck
import { PageHeader } from "../../data";
import { Stack, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Add24Regular } from "@fluentui/react-icons";

export default function NewCoupon({ main, setShowForm }) {
  return (
    <PageHeader
      title="Promotions & Coupons"
      subtitle="Discount codes buyers can apply at checkout."
      action={
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          gap={0.7}
          onClick={() => setShowForm((v) => !v)}
          sx={{
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.8,
            py: 1,
            cursor: "pointer",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <Add24Regular style={{ fontSize: 16 }} />
          <Typography
            sx={{ fontSize: 12.5, fontWeight: 700, fontFamily: typefaces.primary }}
          >
            New coupon
          </Typography>
        </Stack>
      }
    />
  );
}
