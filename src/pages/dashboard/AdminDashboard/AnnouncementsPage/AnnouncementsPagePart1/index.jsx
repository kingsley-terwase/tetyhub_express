// @ts-nocheck
import { SENT } from "../data";
import { SectionCard, EmptyState, StatusChip } from "../../data";
import { Megaphone24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";

export default function AnnouncementsPagePart1({ border, fg }) {
  return (
    SENT.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Megaphone24Regular}
          title="No announcements yet"
          subtitle="Anything you send will show up here."
        />
      </SectionCard>
    ) : (
      <SectionCard noPadding>
        <Stack>
          {SENT.map((a, i) => (
            <Stack
              key={a.id}
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              gap={{ xs: 0.5, sm: 1.4 }}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.4,
                borderTop: i === 0 ? "none" : `1px solid ${border.primary}`,
              }}
            >
              <Stack sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                >
                  {a.title}
                </Typography>
                <Typography
                  sx={{ fontSize: 11.5, color: fg.tertiary, mt: 0.2 }}
                >
                  {a.audience} · {a.reach} · {a.date}
                </Typography>
              </Stack>
              <StatusChip status={a.status} size="sm" />
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    )
  );
}
