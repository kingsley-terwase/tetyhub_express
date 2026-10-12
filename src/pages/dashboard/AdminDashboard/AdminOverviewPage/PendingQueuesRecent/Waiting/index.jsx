// @ts-nocheck
import { SectionCard, StatusChip } from "../../../data";
import QueuePanel from "../../QueuePanel";
import { StoreMicrosoft24Regular } from "@fluentui/react-icons";
import { PENDING_SELLERS } from "../../data";
import { Stack, Typography } from "@mui/material";

export default function Waiting({ border, fg, main, navigate }) {
  return (
    <SectionCard sx={{ flex: 1, minWidth: 0 }} noPadding>
      <QueuePanel
        icon={StoreMicrosoft24Regular}
        title="Seller approvals"
        count={PENDING_SELLERS.length}
        viewAllHref="/dashboard/admin/seller-approvals"
        navigate={navigate}
        fg={fg}
        border={border}
        main={main}
      >
        {PENDING_SELLERS.map((s) => (
          <Stack
            key={s.id}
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
                {s.name}
              </Typography>
              <Typography
                sx={{ fontSize: 11.5, color: fg.tertiary }}
                noWrap
              >
                {s.category}
              </Typography>
            </Stack>
            <Stack alignItems="flex-end" sx={{ flexShrink: 0 }}>
              <StatusChip status="pending" size="sm" />
              <Typography
                sx={{ fontSize: 10.5, color: fg.tertiary, mt: 0.4 }}
              >
                waiting {s.waiting}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </QueuePanel>
    </SectionCard>
  );
}
