import { Box, Stack, Typography } from "@mui/material";
import { CheckmarkCircle24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { EmptyState, Panel, Pill } from "@/components/dashboard";
import { Bone } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { typefaces } from "@/lib/theme";

/** Products running low — GET /vendor/dashboard/low-stock. */
export default function LowStock({ items = [], pendingRequests = 0, loading }) {
  const navigate = useNavigate();
  const { fg, border, bg } = useColor();
  return (
    <Panel title="Needs your attention" padded={false} sx={{ height: "100%" }}>
      {loading ? <Stack gap={1.5} sx={{ p: 2.5 }}>{[0, 1, 2].map((i) => <Bone key={i} h={44} />)}</Stack> : (
        <Stack>
          {pendingRequests > 0 && (
            <Box onClick={() => navigate("/dashboard/seller/bookings")} sx={{ px: 2.5, py: 1.75, cursor: "pointer", borderBottom: `1px solid ${border.secondary}`, "&:hover": { backgroundColor: bg.secondary } }}>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800 }}>{pendingRequests} booking request{pendingRequests > 1 ? "s" : ""} waiting</Typography>
              <Typography sx={{ fontSize: 13, color: fg.secondary }}>Reply quickly — buyers book the fastest responders.</Typography>
            </Box>
          )}
          {items.map((p) => (
            <Stack key={p.id} direction="row" alignItems="center" justifyContent="space-between" onClick={() => navigate("/dashboard/seller/products")} sx={{ px: 2.5, py: 1.5, cursor: "pointer", borderBottom: `1px solid ${border.secondary}`, "&:hover": { backgroundColor: bg.secondary } }}>
              <Typography noWrap sx={{ fontWeight: 600, maxWidth: "70%" }}>{p.name}</Typography>
              <Pill tone={p.stock === 0 ? "danger" : "warning"}>{p.stock === 0 ? "Out of stock" : `${p.stock} left`}</Pill>
            </Stack>
          ))}
          {!items.length && !pendingRequests && <EmptyState icon={CheckmarkCircle24Regular} title="All caught up" body="Low-stock products and new booking requests show up here." />}
        </Stack>
      )}
    </Panel>
  );
}
