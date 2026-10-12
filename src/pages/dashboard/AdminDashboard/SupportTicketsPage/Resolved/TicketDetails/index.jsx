// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { PanelSectionTitle, DetailRow, StatusChip } from "../../../data";
import { PRIORITY_COLOR } from "../../data";

export default function TicketDetails({ border, fg, main, selected, statusChipKey }) {
  return (
    selected && (
      <Stack gap={2.4}>
        <Box>
          <PanelSectionTitle>Ticket details</PanelSectionTitle>
          <DetailRow
            label="Status"
            value={
              <StatusChip
                status={statusChipKey(selected.status)}
                size="sm"
              />
            }
          />
          <DetailRow label="Type" value={selected.type} />
          <DetailRow
            label="Priority"
            value={
              <Stack
                direction="row"
                alignItems="center"
                gap={0.6}
                justifyContent="flex-end"
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: PRIORITY_COLOR[selected.priority],
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: fg.primary,
                    textTransform: "capitalize",
                  }}
                >
                  {selected.priority}
                </Typography>
              </Stack>
            }
          />
          <DetailRow label="Requester email" value={selected.email} />
          <DetailRow
            label="Assigned to"
            value={selected.assigned ?? "Unassigned"}
          />
          <DetailRow label="Opened" value={selected.time} />
        </Box>
    
        <Box>
          <PanelSectionTitle>Conversation</PanelSectionTitle>
          <Stack gap={1.1}>
            {selected.messages.map((m, i) => (
              <Stack
                key={i}
                direction="row"
                gap={1}
                alignItems="flex-start"
              >
                <Box
                  sx={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color:
                      m.from === selected.requester
                        ? fg.tertiary
                        : main.primary,
                    border: `1px solid ${border.primary}`,
                    borderRadius: 999,
                    px: 1,
                    py: 0.3,
                    flexShrink: 0,
                    mt: 0.1,
                    whiteSpace: "nowrap",
                  }}
                >
                  {m.from}
                </Box>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    color: fg.secondary,
                    lineHeight: 1.5,
                  }}
                >
                  {m.text}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Stack>
    )
  );
}
