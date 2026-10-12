// @ts-nocheck
import { SectionCard, EmptyState, money, StatusChip } from "../../data";
import { Cart24Regular, ChevronRight24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";
import HeadCell from "../HeadCell";
import Cell from "../Cell";

export default function Order({ border, fg, filtered }) {
  return (
    <SectionCard noPadding>
      {filtered.length === 0 ? (
        <EmptyState
          icon={Cart24Regular}
          title="No orders match"
          subtitle="Try a different filter or search term."
        />
      ) : (
        <>
          {/* Desktop table header */}
          <Stack
            direction="row"
            sx={{
              display: { xs: "none", md: "flex" },
              px: 2.4,
              py: 1.2,
              borderBottom: `1px solid ${border.primary}`,
            }}
          >
            <HeadCell w="16%">Order</HeadCell>
            <HeadCell w="20%">Customer</HeadCell>
            <HeadCell w="18%">Seller</HeadCell>
            <HeadCell w="20%">Items</HeadCell>
            <HeadCell w="12%">Amount</HeadCell>
            <HeadCell w="14%">Status</HeadCell>
          </Stack>
    
          <Stack>
            {filtered.map((o) => (
              <Stack
                key={o.id}
                direction={{ xs: "column", md: "row" }}
                alignItems={{ xs: "flex-start", md: "center" }}
                gap={{ xs: 0.6, md: 0 }}
                sx={{
                  px: { xs: 1.75, sm: 2.4 },
                  py: 1.5,
                  borderBottom: `1px solid ${border.primary}`,
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.02)" },
                  "&:last-of-type": { borderBottom: "none" },
                }}
              >
                <Cell w="16%">
                  <Typography
                    sx={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                  >
                    {o.id}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: fg.tertiary,
                      display: { xs: "block", md: "none" },
                    }}
                  >
                    {o.date}
                  </Typography>
                </Cell>
                <Cell w="20%" label="Customer" fg={fg}>
                  <Typography sx={{ fontSize: 13, color: fg.primary }}>
                    {o.customer}
                  </Typography>
                </Cell>
                <Cell w="18%" label="Seller" fg={fg}>
                  <Typography sx={{ fontSize: 13, color: fg.secondary }}>
                    {o.seller}
                  </Typography>
                </Cell>
                <Cell w="20%" label="Items" fg={fg}>
                  <Typography
                    sx={{ fontSize: 12.5, color: fg.secondary }}
                    noWrap
                  >
                    {o.items}
                  </Typography>
                </Cell>
                <Cell w="12%" label="Amount" fg={fg}>
                  <Typography
                    sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                  >
                    {money(o.amount)}
                  </Typography>
                </Cell>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    width: { xs: "100%", md: "14%" },
                    mt: { xs: 0.6, md: 0 },
                  }}
                >
                  <StatusChip status={o.status} size="sm" />
                  <ChevronRight24Regular
                    style={{
                      fontSize: 16,
                      color: fg.tertiary,
                      display: "inline-block",
                    }}
                    className="desktop-only"
                  />
                </Stack>
              </Stack>
            ))}
          </Stack>
        </>
      )}
    </SectionCard>
  );
}
