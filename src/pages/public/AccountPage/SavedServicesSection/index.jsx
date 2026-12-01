// @ts-nocheck
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Bookmark24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { ActionButton, EmptyState, PageHeader, Pager, PanelSkeleton, Pill } from "@/components/dashboard";
import { useBookmarkActions, useBookmarks } from "@/Hooks/engagement";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { radius } from "@/lib/theme";

const LIMIT = 12;

/** GET /service-bookmarks · DELETE /services/bookmarks/:bookmarkId/remove */
export default function SavedServicesSection() {
  const { fg, bg, border } = useColor();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { data, loading } = useBookmarks(page, LIMIT);
  const { remove } = useBookmarkActions();
  const rows = data?.rows ?? [];
  return (
    <Box>
      <PageHeader title="Saved services" subtitle="Providers and services you've bookmarked." />
      {loading ? <PanelSkeleton height={240} /> : !rows.length ? <EmptyState icon={Bookmark24Regular} title="No saved services" body="Bookmark a service to find it again quickly." action={<ActionButton onClick={() => navigate("/services")}>Browse services</ActionButton>} /> : (
        <>
          <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(3, 1fr)" } }}>
            {rows.map((s) => (
              <Box key={s.bookmark_id} sx={{ borderRadius: radius[6], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary, overflow: "hidden" }}>
                <Box onClick={() => navigate(`/service/${s.slug ?? s.service_id}`)} sx={{ height: 140, cursor: "pointer", backgroundColor: bg.secondary }}>{s.thumbnail && <Box component="img" src={s.thumbnail} alt={s.name} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}</Box>
                <Stack gap={0.75} sx={{ p: 1.75 }}>
                  <Typography sx={{ fontWeight: 700, color: fg.primary }}>{s.name}</Typography>
                  <Typography sx={{ fontSize: 13, color: fg.secondary, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{s.short_description}</Typography>
                  <Stack direction="row" gap={1} alignItems="center"><Typography sx={{ fontWeight: 800 }}>{formatMoney(s.base_price, s.currency)}</Typography>{s.duration_mins && <Pill tone="neutral">{s.duration_mins} min</Pill>}</Stack>
                  <Stack direction="row" gap={1} sx={{ pt: 0.5 }}><ActionButton size="sm" sx={{ flex: 1 }} onClick={() => navigate(`/service/${s.slug ?? s.service_id}`)}>Book now</ActionButton><ActionButton size="sm" variant="outline" disabled={remove.busy} onClick={() => remove.run(s.bookmark_id)}>Remove</ActionButton></Stack>
                </Stack>
              </Box>
            ))}
          </Box>
          <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
        </>
      )}
    </Box>
  );
}
