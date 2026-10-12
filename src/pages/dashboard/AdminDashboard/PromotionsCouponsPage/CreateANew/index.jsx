// @ts-nocheck
import { SectionCard } from "../../data";
import { Typography, Stack, Box } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import FormField from "../FormField";

export default function CreateANew({ border, fg, main, showForm }) {
  return (
    showForm && (
      <SectionCard sx={{ mb: 2.4 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontWeight: 800,
            fontSize: 14,
            color: fg.primary,
            mb: 1.6,
          }}
        >
          Create a new coupon
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={1.4}
          sx={{ mb: 1.4 }}
        >
          <FormField
            label="Code"
            placeholder="e.g. AUGUST15"
            border={border}
            fg={fg}
          />
          <FormField
            label="Discount"
            placeholder="e.g. 15% or ₦2,000"
            border={border}
            fg={fg}
          />
        </Stack>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={1.4}
          sx={{ mb: 1.8 }}
        >
          <FormField
            label="Usage limit"
            placeholder="e.g. 500"
            border={border}
            fg={fg}
          />
          <FormField
            label="Expiry date"
            placeholder="e.g. 30 Sep 2026"
            border={border}
            fg={fg}
          />
        </Stack>
        <Stack direction="row" justifyContent="flex-end">
          <Box
            sx={{
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.sm ?? 8,
              px: 2.2,
              py: 1,
              fontSize: 12.5,
              fontWeight: 700,
              fontFamily: typefaces.primary,
              cursor: "pointer",
              width: { xs: "100%", sm: "auto" },
              textAlign: "center",
            }}
          >
            Create coupon
          </Box>
        </Stack>
      </SectionCard>
    )
  );
}
