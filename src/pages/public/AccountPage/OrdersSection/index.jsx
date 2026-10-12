// @ts-nocheck
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Box24Regular } from "@fluentui/react-icons";
import { ORDERS } from "../data";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";
import EmptyState from "../EmptyState";
import StatusPill from "../StatusPill";
import { money } from "../lib";

function OrdersSection({ navigate, bg, fg, border, main }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Confirmed", "Completed", "Cancelled"];
  const filtered =
    filter === "All" ? ORDERS : ORDERS.filter((o) => o.status === filter);

  return (
    <Box>
      <SectionHeader
        title="Orders"
        subtitle="Track, manage, and review your past orders."
        fg={fg}
      />
      <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mb: 2 }}>
        {filters.map((f) => (
          <Box
            key={f}
            onClick={() => setFilter(f)}
            sx={{
              border: `1px solid ${filter === f ? main.primary : border.primary}`,
              backgroundColor: filter === f ? main.primary : "transparent",
              color: filter === f ? "#fff" : fg.primary,
              borderRadius: radiusTokens.full ?? 999,
              px: 1.6,
              py: 0.7,
              fontSize: 12.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {f}
          </Box>
        ))}
      </Stack>

      {filtered.length === 0 ? (
        <SectionCard border={border} bg={bg}>
          <EmptyState
            icon={Box24Regular}
            title="No orders here"
            body="Orders matching this filter will show up here."
            fg={fg}
            main={main}
          />
        </SectionCard>
      ) : (
        <Stack gap={1.2}>
          {filtered.map((o) => (
            <SectionCard key={o.id} border={border} bg={bg}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                gap={1}
              >
                <Stack>
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {o.id}
                    </Typography>
                    <StatusPill status={o.status} />
                  </Stack>
                  <Typography
                    sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.4 }}
                  >
                    {o.item} · Qty {o.qty} · {o.date}
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" gap={1.6}>
                  <Typography
                    sx={{ fontSize: 14, fontWeight: 800, color: fg.primary }}
                  >
                    {money(o.total)}
                  </Typography>
                  <Box
                    onClick={() =>
                      navigate("/track-order", { state: { orderId: o.id } })
                    }
                    sx={{
                      border: `1px solid ${border.primary}`,
                      borderRadius: radiusTokens.sm ?? 8,
                      px: 1.6,
                      py: 0.7,
                      fontSize: 12,
                      fontWeight: 700,
                      color: fg.primary,
                      cursor: "pointer",
                    }}
                  >
                    View details
                  </Box>
                </Stack>
              </Stack>
            </SectionCard>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default OrdersSection;
