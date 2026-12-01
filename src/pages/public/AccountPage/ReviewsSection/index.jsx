// @ts-nocheck
import { useMemo, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Star24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel, PanelSkeleton } from "@/components/dashboard";
import { ReviewModal } from "@/components/feature";
import { useOrders } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatDate } from "@/lib/format";
import { canReview, orderCode, orderItems } from "@/pages/orders/orderLib";

/** Products from delivered orders, ready to rate. POST /reviews/product/:id/create */
export default function ReviewsSection() {
  const { fg, border } = useColor();
  const { data, loading } = useOrders("customer", 1, 20);
  const [target, setTarget] = useState(null);
  const [done, setDone] = useState([]);
  const items = useMemo(() => (data?.rows ?? []).filter(canReview).flatMap((o) => orderItems(o).map((i) => ({ ...i, order: o }))).filter((i) => !done.includes(i.product_id)), [data, done]);
  return (
    <Box>
      <PageHeader title="To review" subtitle="Share how your delivered items turned out — it helps other shoppers." />
      <Panel padded={false}>
        {loading ? <Box sx={{ p: 2.5 }}><PanelSkeleton height={160} /></Box> : !items.length ? <EmptyState icon={Star24Regular} title="Nothing to review" body="Delivered items will appear here when they're ready for a rating." />
          : items.map((i, idx) => (
            <Stack key={`${i.order.id}-${i.id}`} direction="row" justifyContent="space-between" alignItems="center" gap={2} sx={{ px: 2.5, py: 1.75, borderTop: idx ? `1px solid ${border.secondary}` : "none" }}>
              <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>{i.product_name}</Typography><Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{orderCode(i.order)} · {formatDate(i.order.created_at)}</Typography></Box>
              <ActionButton size="sm" onClick={() => setTarget(i)}>Write a review</ActionButton>
            </Stack>
          ))}
      </Panel>
      <ReviewModal open={Boolean(target)} onClose={() => setTarget(null)} kind="product" id={target?.product_id} name={target?.product_name} onDone={() => setDone((d) => [...d, target.product_id])} />
    </Box>
  );
}
