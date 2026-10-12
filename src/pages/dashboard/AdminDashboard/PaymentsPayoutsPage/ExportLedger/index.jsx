// @ts-nocheck
import { PageHeader } from "../../data";
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { ArrowDownload24Regular } from "@fluentui/react-icons";

export default function ExportLedger({ border, fg }) {
  return (
    <PageHeader
      title="Payments & Payouts"
      subtitle="The full money ledger — what came in, what went out."
      action={
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          gap={0.7}
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.6,
            py: 1,
            cursor: "pointer",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <ArrowDownload24Regular
            style={{ fontSize: 15, color: fg.secondary }}
          />
          <Typography
            sx={{ fontSize: 12.5, fontWeight: 700, color: fg.secondary }}
          >
            Export ledger
          </Typography>
        </Stack>
      }
    />
  );
}
