// @ts-nocheck
import { SectionCard, money, StatusChip } from "../../../data";
import QueuePanel from "../../QueuePanel";
import { Cart24Regular } from "@fluentui/react-icons";
import { RECENT_ORDERS } from "../../data";
import { Stack, Typography, Box } from "@mui/material";

export default function PendingQueuesRecentPart2({ border, fg, main, navigate }) {
  return (
    <SectionCard sx={{ flex: 1.2, minWidth: 0 }} noPadding>
      <QueuePanel
        icon={Cart24Regular}
        title="Recent orders"
        count={RECENT_ORDERS.length}
        viewAllHref="/dashboard/admin/orders"
        navigate={navigate}
        fg={fg}
        border={border}
        main={main}
      >
        {RECENT_ORDERS.map((o) => (
          <Stack
            key={o.id}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={1}
            sx={{
              px: { xs: 1.75, sm: 2.4 },
              py: 1.3,
              borderTop: `1px solid ${border.primary}`,
            }}
          >
            <Stack sx={{ minWidth: 0 }}>
              <Typography
                sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                noWrap
              >
                {o.customer}
              </Typography>
              <Typography
                sx={{ fontSize: 11.5, color: fg.tertiary }}
                noWrap
              >
                {o.id} · {o.seller}
              </Typography>
            </Stack>
            <Stack alignItems="flex-end" sx={{ flexShrink: 0 }}>
              <Typography
                sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}
              >
                {money(o.amount)}
              </Typography>
              <Box sx={{ mt: 0.3 }}>
                <StatusChip status={o.status} size="sm" />
              </Box>
            </Stack>
          </Stack>
        ))}
      </QueuePanel>
    </SectionCard>
  );
}
