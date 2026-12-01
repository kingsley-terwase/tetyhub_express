import { useColor } from "@/contexts/color";
import { Stack, Typography } from "@mui/material";
import ActionButton from "../ActionButton";

/* ─────────────────────────────── Pager ─────────────────────────────── */

/** Server-side pager: "Showing 1–10 of 42" with Previous / Next. `page` is 1-based. */
export function Pager({ page, limit, total, onChange }) {
  const { fg, border } = useColor();
  const pages = Math.max(1, Math.ceil((total || 0) / limit));
  if (!total || pages <= 1) return null;
  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ px: 2.5, py: 1.5, borderTop: `1px solid ${border.secondary}` }}>
      <Typography sx={{ fontSize: 13, color: fg.secondary }}>Showing {from}–{to} of {total}</Typography>
      <Stack direction="row" gap={1} alignItems="center">
        <ActionButton size="sm" variant="outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</ActionButton>
        <Typography sx={{ fontSize: 13, color: fg.tertiary, px: 0.5 }}>{page} / {pages}</Typography>
        <ActionButton size="sm" variant="outline" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</ActionButton>
      </Stack>
    </Stack>
  );
}

export default Pager;
