// @ts-nocheck
import { SidePanel, Avatar, RowAction, StatBlock, money, PanelSectionTitle, DetailRow, StatusChip } from "../../data";
import { Stack, Box, Typography } from "@mui/material";
import { PersonProhibited24Regular, CheckmarkCircle24Regular, Mail24Regular, Call24Regular, Location24Regular } from "@fluentui/react-icons";
import { radiusTokens } from "@/lib/theme";

export default function Overview({ border, fg, selected, setSelected, setStatus }) {
  return (
    <SidePanel
      open={!!selected}
      onClose={() => setSelected(null)}
      title={selected?.name}
      subtitle={selected?.email}
      avatar={selected && <Avatar name={selected.name} size={40} />}
      footer={
        selected && (
          <Stack direction="row" gap={0.8}>
            {selected.status !== "banned" ? (
              <RowAction
                icon={PersonProhibited24Regular}
                label="Ban account"
                tone="danger"
                onClick={() => setStatus(selected.id, "banned")}
              />
            ) : (
              <RowAction
                icon={CheckmarkCircle24Regular}
                label="Unban account"
                tone="primary"
                onClick={() => setStatus(selected.id, "active")}
              />
            )}
          </Stack>
        )
      }
    >
      {selected && (
        <Stack gap={2.4}>
          <Stack direction="row" gap={1.4}>
            <StatBlock label="Orders" value={String(selected.orders)} />
            <StatBlock label="Total spent" value={money(selected.spent)} />
          </Stack>
    
          <Box>
            <PanelSectionTitle>Overview</PanelSectionTitle>
            <DetailRow
              label="Status"
              value={
                <StatusChip
                  status={
                    selected.status === "active"
                      ? "approved"
                      : selected.status === "flagged"
                        ? "flagged"
                        : "rejected"
                  }
                  size="sm"
                />
              }
            />
            <DetailRow label="Member since" value={selected.joined} />
          </Box>
    
          <Box>
            <PanelSectionTitle>Contact</PanelSectionTitle>
            <Stack gap={1}>
              <Stack direction="row" alignItems="center" gap={1}>
                <Mail24Regular style={{ fontSize: 15, color: fg.tertiary }} />
                <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
                  {selected.email}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1}>
                <Call24Regular style={{ fontSize: 15, color: fg.tertiary }} />
                <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
                  {selected.phone}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1}>
                <Location24Regular
                  style={{ fontSize: 15, color: fg.tertiary }}
                />
                <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
                  {selected.city}
                </Typography>
              </Stack>
            </Stack>
          </Box>
    
          <Box>
            <PanelSectionTitle>Order history</PanelSectionTitle>
            <Stack gap={0.9}>
              {selected.recentOrders.map((o) => (
                <Stack
                  key={o.id}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    border: `1px solid ${border.primary}`,
                    borderRadius: radiusTokens.sm ?? 8,
                    px: 1.4,
                    py: 0.9,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: fg.primary,
                    }}
                  >
                    {o.id}
                  </Typography>
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {money(o.amount)}
                    </Typography>
                    <StatusChip status={o.status} size="sm" />
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Stack>
      )}
    </SidePanel>
  );
}
