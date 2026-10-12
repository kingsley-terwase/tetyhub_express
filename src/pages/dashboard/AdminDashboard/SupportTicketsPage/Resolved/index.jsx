// @ts-nocheck
import { SidePanel, Avatar, RowAction } from "../../data";
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";

import TicketDetails from "./TicketDetails";

export default function Resolved({ border, claim, fg, main, resolve, selected, setSelected, statusChipKey }) {
  return (
    <SidePanel
      open={!!selected}
      onClose={() => setSelected(null)}
      title={selected?.subject}
      subtitle={selected?.requester}
      avatar={selected && <Avatar name={selected.requester} size={40} />}
      footer={
        selected && (
          <Stack direction="row" gap={0.8}>
            {selected.status === "open" && (
              <RowAction
                label="Claim ticket"
                tone="primary"
                onClick={() => claim(selected.id)}
              />
            )}
            {selected.status === "pending" && (
              <RowAction
                label="Mark resolved"
                tone="primary"
                onClick={() => resolve(selected.id)}
              />
            )}
            {selected.status === "resolved" && (
              <Box
                sx={{
                  backgroundColor: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  borderRadius: radiusTokens.sm ?? 8,
                  px: 1.4,
                  py: 1,
                  flexGrow: 1,
                }}
              >
                <Typography sx={{ fontSize: 12.5, color: palette.success }}>
                  Resolved
                </Typography>
              </Box>
            )}
          </Stack>
        )
      }
    >
      <TicketDetails border={border} fg={fg} main={main} selected={selected} statusChipKey={statusChipKey} />
    </SidePanel>
  );
}
