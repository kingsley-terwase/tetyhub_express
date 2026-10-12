// @ts-nocheck
import { SidePanel, RowAction, StatBlock, money, PanelSectionTitle, DetailRow } from "../../data";
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";
import { DocumentText24Regular, ArrowUndo24Regular, Handshake24Regular } from "@fluentui/react-icons";

export default function Resolution({ border, fg, main, resolve, selected, setSelected }) {
  return (
    <SidePanel
      open={!!selected}
      onClose={() => setSelected(null)}
      title={selected?.order}
      subtitle={selected && `${selected.buyer} vs ${selected.seller}`}
      footer={
        selected &&
        (selected.status === "resolved" ? (
          <Box
            sx={{
              backgroundColor: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.25)",
              borderRadius: radiusTokens.sm ?? 8,
              px: 1.4,
              py: 1,
            }}
          >
            <Typography sx={{ fontSize: 12.5, color: palette.success }}>
              Resolution: {selected.resolution}
            </Typography>
          </Box>
        ) : (
          <Stack gap={0.8}>
            <RowAction
              icon={DocumentText24Regular}
              label="Request more evidence"
              onClick={() => {}}
            />
            <Stack direction="row" gap={0.8}>
              <RowAction
                icon={ArrowUndo24Regular}
                label="Refund buyer"
                tone="danger"
                onClick={() =>
                  resolve(selected.id, "Full refund issued to buyer")
                }
              />
              <RowAction
                icon={Handshake24Regular}
                label="Release to seller"
                tone="primary"
                onClick={() =>
                  resolve(selected.id, "Funds released to seller")
                }
              />
            </Stack>
          </Stack>
        ))
      }
    >
      {selected && (
        <Stack gap={2.4}>
          <Stack direction="row" gap={1.4}>
            <StatBlock
              label="Amount in dispute"
              value={money(selected.amount)}
            />
            <StatBlock
              label="Status"
              value={
                selected.status === "open"
                  ? "Open"
                  : selected.status === "investigating"
                    ? "Investigating"
                    : "Resolved"
              }
              accent={
                selected.status === "open"
                  ? palette.danger
                  : selected.status === "investigating"
                    ? palette.info
                    : palette.success
              }
            />
          </Stack>
    
          <Box>
            <PanelSectionTitle>Case details</PanelSectionTitle>
            <DetailRow label="Order" value={selected.order} />
            <DetailRow label="Buyer" value={selected.buyer} />
            <DetailRow label="Seller" value={selected.seller} />
            <DetailRow label="Reason" value={selected.reason} />
            <DetailRow label="Opened" value={selected.opened} />
          </Box>
    
          <Box>
            <PanelSectionTitle>Conversation</PanelSectionTitle>
            <Stack gap={1.1}>
              {selected.thread.map((m, i) => (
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
                      color: m.from === "Admin" ? main.primary : fg.tertiary,
                      border: `1px solid ${border.primary}`,
                      borderRadius: 999,
                      px: 1,
                      py: 0.3,
                      flexShrink: 0,
                      mt: 0.1,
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
      )}
    </SidePanel>
  );
}
