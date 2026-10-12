// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { BATCHES } from "../../data";
import { SectionCard, money, StatusChip, RowAction } from "../../../data";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Wallet24Regular, ArrowRepeatAll24Regular } from "@fluentui/react-icons";

export default function BatchX({ fg, main }) {
  return (
    <Stack gap={1.4}>
      {BATCHES.map((b) => (
        <SectionCard key={b.id}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "stretch", sm: "center" }}
            gap={1.4}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: radiusTokens.sm ?? 8,
                backgroundColor: `${main.primary}16`,
                color: main.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Wallet24Regular style={{ fontSize: 19 }} />
            </Box>
            <Stack sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
              >
                Batch {b.id.toUpperCase()} · {b.date}
              </Typography>
              <Typography
                sx={{ fontSize: 12, color: fg.tertiary, mt: 0.2 }}
              >
                {b.sellers} sellers paid
              </Typography>
            </Stack>
            <Stack
              direction="row"
              alignItems="center"
              gap={1.4}
              sx={{ flexShrink: 0 }}
            >
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: typefaces.display,
                  color: fg.primary,
                }}
              >
                {money(b.total)}
              </Typography>
              <StatusChip status={b.status} size="sm" />
              {b.status === "failed" && (
                <RowAction
                  icon={ArrowRepeatAll24Regular}
                  label="Retry"
                  tone="primary"
                  onClick={() => {}}
                />
              )}
            </Stack>
          </Stack>
        </SectionCard>
      ))}
    </Stack>
  );
}
