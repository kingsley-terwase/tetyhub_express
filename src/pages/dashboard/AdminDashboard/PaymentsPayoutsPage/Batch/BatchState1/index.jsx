// @ts-nocheck
import { SectionCard, EmptyState, money, StatusChip } from "../../../data";
import { ReceiptMoney24Regular } from "@fluentui/react-icons";
import { Stack, Box, Typography } from "@mui/material";
import { palette } from "@/lib/theme";

export default function BatchState1({ border, fg, filteredTx }) {
  return (
    <SectionCard noPadding>
      {filteredTx.length === 0 ? (
        <EmptyState
          icon={ReceiptMoney24Regular}
          title="No transactions match"
          subtitle="Try a different search."
        />
      ) : (
        <Stack>
          {filteredTx.map((t) => (
            <Stack
              key={t.id}
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={{ xs: 0.4, md: 0 }}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.4,
                borderBottom: `1px solid ${border.primary}`,
                "&:last-of-type": { borderBottom: "none" },
              }}
            >
              <Box sx={{ flex: { md: "0 0 16%" } }}>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: fg.primary,
                  }}
                >
                  {t.type}
                </Typography>
              </Box>
              <Box sx={{ flex: { md: "0 0 18%" } }}>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {t.order}
                </Typography>
              </Box>
              <Box sx={{ flex: { md: "1 1 auto" } }}>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {t.party}
                </Typography>
              </Box>
              <Box sx={{ flex: { md: "0 0 12%" } }}>
                <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                  {t.date}
                </Typography>
              </Box>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  flex: { xs: "1 1 auto", md: "0 0 22%" },
                  width: { xs: "100%", md: "auto" },
                  mt: { xs: 0.4, md: 0 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: t.amount < 0 ? palette.danger : fg.primary,
                  }}
                >
                  {t.amount < 0 ? "− " : ""}
                  {money(Math.abs(t.amount))}
                </Typography>
                <StatusChip status={t.status} size="sm" />
              </Stack>
            </Stack>
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}
