import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight24Regular, CheckmarkCircle24Regular } from "@fluentui/react-icons";
import { EmptyState, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";

const TONE = { urgent: palette.danger, normal: palette.warning, info: palette.info };
const LABEL = { urgent: "Urgent", normal: "To do", info: "FYI" };

export default function ActionQueue({ data, loading }) {
  const navigate = useNavigate();
  const { fg, border, bg } = useColor();
  if (loading) return <PanelSkeleton height={380} />;
  const items = data?.actions ?? [];

  return (
    <Panel title="Needs your attention" subtitle={items.length ? `${items.length} items` : "You're all caught up"} padded={false} bodySx={{ p: 0 }} sx={{ height: "100%" }}>
      {items.length === 0 ? (
        <EmptyState icon={CheckmarkCircle24Regular} title="Nothing waiting on you" body="New requests, disputes and orders will show up here." />
      ) : (
        <Stack>
          {items.map((a, i) => (
            <Box
              key={a.id}
              onClick={() => navigate(a.path)}
              sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", px: 2.5, py: 1.75, cursor: "pointer", borderTop: i === 0 ? "none" : `1px solid ${border.secondary}`, "&:hover": { backgroundColor: bg.secondary } }}
            >
              <Box sx={{ mt: 0.8, width: 8, height: 8, borderRadius: "50%", flexShrink: 0, backgroundColor: TONE[a.severity] }} />
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
                  <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 14.5, color: fg.primary }}>{a.title}</Typography>
                  {a.severity === "urgent" && <Pill tone="danger" sx={{ py: 0.15, fontSize: 11 }}>{LABEL[a.severity]}</Pill>}
                </Stack>
                <Typography sx={{ mt: 0.25, fontSize: 13, lineHeight: 1.5, color: fg.secondary }}>{a.detail}</Typography>
                <Stack direction="row" alignItems="center" gap={0.5} sx={{ mt: 0.75, color: palette.primary, fontSize: 13, fontWeight: 700 }}>
                  {a.cta}
                  <ArrowRight24Regular style={{ fontSize: 15 }} />
                </Stack>
              </Box>
            </Box>
          ))}
        </Stack>
      )}
    </Panel>
  );
}
