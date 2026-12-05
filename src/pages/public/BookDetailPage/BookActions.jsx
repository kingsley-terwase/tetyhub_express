import { useState } from "react";
import { Box, Button, Dialog, Stack, Typography } from "@mui/material";
import { Book24Regular, Checkmark24Filled, Edit24Regular, LockClosed24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { PriceTag } from "@/components/books";
import { formatNaira } from "@/config/platform";
import { useColor } from "@/contexts/color";
import { useAcquireBook } from "@/Hooks/books";
import { paths } from "@/lib/slug";
import { palette, radius, typefaces } from "@/lib/theme";

const BTN = { height: 50, borderRadius: radius.full, textTransform: "none", fontFamily: typefaces.display, fontWeight: 900, fontSize: 15 };

/** Buy / read / library actions. Payment is a demo until the real checkout API is connected. */
export default function BookActions({ book, owned, isOwner }) {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  const acquire = useAcquireBook();
  const [confirm, setConfirm] = useState(false);
  const readPath = `${paths.book(book)}/read`;
  const run = async (after) => {
    try { await acquire.mutateAsync(book.id); after?.(); } catch { /* error toast shown by the hook */ }
  };
  return (
    <Stack gap={1.5} sx={{ p: 2.5, borderRadius: radius[6], border: `1px solid ${border.secondary}`, backgroundColor: bg.tertiary }}>
      <Stack direction="row" alignItems="baseline" justifyContent="space-between">
        <PriceTag price={book.price} size={30} color={fg.primary} />
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, fontWeight: 700 }}>PDF edition</Typography>
      </Stack>
      {owned || isOwner ? (
        <>
          <Button onClick={() => navigate(readPath)} startIcon={<Book24Regular />} variant="contained" sx={{ ...BTN, backgroundColor: palette.primary }}>Read now</Button>
          {isOwner
            ? <Button onClick={() => navigate(`/dashboard/seller/books/${book.id}/edit`)} startIcon={<Edit24Regular />} variant="outlined" sx={{ ...BTN, color: fg.primary, borderColor: border.primary }}>Edit your book</Button>
            : <Stack direction="row" alignItems="center" gap={0.6} sx={{ color: palette.success, fontWeight: 800, fontSize: 13.5 }}><Checkmark24Filled style={{ fontSize: 18 }} />In your library</Stack>}
        </>
      ) : book.price === 0 ? (
        <Button disabled={acquire.isPending} onClick={() => run(() => navigate(readPath))} startIcon={<Book24Regular />} variant="contained" sx={{ ...BTN, backgroundColor: palette.accent, color: "#0B1B33" }}>{acquire.isPending ? "Opening…" : "Read free"}</Button>
      ) : (
        <Button onClick={() => setConfirm(true)} startIcon={<LockClosed24Regular />} variant="contained" sx={{ ...BTN, backgroundColor: palette.accent, color: "#0B1B33" }}>Buy for {formatNaira(book.price)}</Button>
      )}
      <Dialog open={confirm} onClose={() => !acquire.isPending && setConfirm(false)} PaperProps={{ sx: { borderRadius: radius[6], p: 1, width: "min(420px, 92vw)", backgroundImage: "none" } }}>
        <Stack gap={1.5} sx={{ p: 2.5 }}>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 20 }}>Confirm purchase</Typography>
          <Typography sx={{ fontSize: 14.5 }}>{book.title} <Box component="span" sx={{ color: fg.secondary }}>by {book.author}</Box></Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>Demo checkout: no money is charged. Real Paystack payment plugs in when the books API is ready.</Typography>
          <Button disabled={acquire.isPending} onClick={() => run(() => { setConfirm(false); navigate(readPath); })} variant="contained" sx={{ ...BTN, backgroundColor: palette.primary }}>{acquire.isPending ? "Processing…" : `Pay ${formatNaira(book.price)}`}</Button>
          <Button disabled={acquire.isPending} onClick={() => setConfirm(false)} sx={{ textTransform: "none", color: fg.secondary }}>Cancel</Button>
        </Stack>
      </Dialog>
    </Stack>
  );
}
