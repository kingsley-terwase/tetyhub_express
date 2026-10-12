// @ts-nocheck
import { SectionCard } from "../../../data";
import QueuePanel from "../../QueuePanel";
import { ImageMultiple24Regular } from "@fluentui/react-icons";
import { FLAGGED_LISTINGS } from "../../data";
import { Stack, Typography } from "@mui/material";

export default function PendingQueuesRecentPart1({ border, fg, main, navigate }) {
  return (
    <SectionCard sx={{ flex: 1, minWidth: 0 }} noPadding>
      <QueuePanel
        icon={ImageMultiple24Regular}
        title="Flagged listings"
        count={FLAGGED_LISTINGS.length}
        viewAllHref="/dashboard/admin/listing-moderation"
        navigate={navigate}
        fg={fg}
        border={border}
        main={main}
      >
        {FLAGGED_LISTINGS.map((l) => (
          <Stack
            key={l.id}
            gap={0.3}
            sx={{
              px: { xs: 1.75, sm: 2.4 },
              py: 1.3,
              borderTop: `1px solid ${border.primary}`,
            }}
          >
            <Typography
              sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
              noWrap
            >
              {l.title}
            </Typography>
            <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
              {l.seller} · {l.reason}
            </Typography>
          </Stack>
        ))}
      </QueuePanel>
    </SectionCard>
  );
}
