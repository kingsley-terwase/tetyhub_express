// @ts-nocheck
import { SectionCard, EmptyState, Avatar, StatusChip, RowAction } from "../../data";
import { Chat24Regular, Open24Regular } from "@fluentui/react-icons";
import { Stack, Typography, Box } from "@mui/material";
import { PRIORITY_COLOR } from "../data";

export default function Priority({ claim, fg, filtered, resolve, setSelected, statusChipKey, tab }) {
  return (
    filtered.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Chat24Regular}
          title={`No ${tab} tickets`}
          subtitle="Nothing needs attention in this view."
        />
      </SectionCard>
    ) : (
      <Stack gap={1.2}>
        {filtered.map((t) => (
          <SectionCard key={t.id}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "stretch", md: "center" }}
              gap={1.4}
            >
              <Stack
                direction="row"
                alignItems="center"
                gap={1.2}
                sx={{ flex: "1 1 40%", minWidth: 0 }}
              >
                <Avatar name={t.requester} />
                <Stack sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                    noWrap
                  >
                    {t.subject}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11.5, color: fg.tertiary }}
                    noWrap
                  >
                    {t.requester} · {t.type} · {t.time}
                  </Typography>
                </Stack>
              </Stack>
    
              <Stack
                direction="row"
                alignItems="center"
                gap={1.2}
                sx={{ flex: "1 1 24%" }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: PRIORITY_COLOR[t.priority],
                    flexShrink: 0,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 12,
                    color: fg.secondary,
                    textTransform: "capitalize",
                  }}
                >
                  {t.priority} priority
                </Typography>
              </Stack>
    
              <Stack sx={{ flex: "1 1 20%" }}>
                <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                  {t.assigned ? `Assigned to ${t.assigned}` : "Unassigned"}
                </Typography>
              </Stack>
    
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
                sx={{ flex: "1 1 26%" }}
              >
                <StatusChip status={statusChipKey(t.status)} size="sm" />
                <Stack direction="row" gap={0.6}>
                  <RowAction
                    icon={Open24Regular}
                    label="Open"
                    onClick={() => setSelected(t)}
                  />
                  {t.status === "open" && (
                    <RowAction
                      label="Claim"
                      tone="primary"
                      onClick={() => claim(t.id)}
                    />
                  )}
                  {t.status === "pending" && (
                    <RowAction
                      label="Resolve"
                      tone="primary"
                      onClick={() => resolve(t.id)}
                    />
                  )}
                </Stack>
              </Stack>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    )
  );
}
