import { Box, Stack, Typography } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";
import { Bone } from "@/components/skeletons";
import { useReviews } from "@/Hooks/reviews";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import ReviewForm from "./ReviewForm";

/** Reviews for a product or service, from the real reviews endpoints. kind: "product" | "service". */
export default function Reviews({ kind, id }) {
  const { bg, fg } = useColor();
  const { loading, reviews, total, submit } = useReviews(kind, id);
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;

  return (
    <Stack gap={2.5}>
      <Stack direction="row" alignItems="center" gap={2}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 44, color: fg.primary }}>{avg ? avg.toFixed(1) : "—"}</Typography>
        <Box><Stack direction="row">{[1, 2, 3, 4, 5].map((n) => <Star24Filled key={n} style={{ fontSize: 20, color: n <= Math.round(avg) ? palette.accent : "#D5DBE6" }} />)}</Stack><Typography sx={{ color: fg.secondary, fontSize: 14 }}>{total} review{total === 1 ? "" : "s"}</Typography></Box>
      </Stack>
      {loading ? [0, 1].map((i) => <Bone key={i} h={92} r={radius[6]} />) : reviews.length === 0 ? (
        <Typography sx={{ color: fg.secondary }}>No reviews yet — be the first to share your experience.</Typography>
      ) : reviews.map((r) => (
        <Box key={r.id} sx={{ p: 2.25, borderRadius: radius[6], backgroundColor: bg.secondary }}>
          <Stack direction="row" alignItems="center" gap={1.25}>
            <Box sx={{ width: 36, height: 36, borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 900, color: "#fff", backgroundColor: palette.primary }}>{(r.author || "V")[0]}</Box>
            <Box sx={{ flexGrow: 1 }}><Typography sx={{ fontWeight: 800, color: fg.primary }}>{r.author || "Verified buyer"}</Typography>{r.date && <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{new Date(r.date).toLocaleDateString("en-GB")}</Typography>}</Box>
            <Stack direction="row">{Array.from({ length: r.rating }).map((_, i) => <Star24Filled key={i} style={{ fontSize: 15, color: palette.accent }} />)}</Stack>
          </Stack>
          {r.comment && <Typography sx={{ mt: 1.25, lineHeight: 1.65, color: fg.secondary }}>{r.comment}</Typography>}
        </Box>
      ))}
      <ReviewForm onSubmit={submit} />
    </Stack>
  );
}
