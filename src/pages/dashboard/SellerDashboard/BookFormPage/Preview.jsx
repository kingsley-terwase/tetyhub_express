import { Box, Stack, Typography } from "@mui/material";
import { BookCover, PriceTag } from "@/components/books";
import { palette } from "@/lib/theme";
import { GhostButton, PrimaryButton, SectionCard } from "../SellerUi";

const CHECKS = [["PDF uploaded", (s) => Boolean(s.pdf || s.existing)], ["Title and author", (s) => s.preview.title.trim() && s.preview.author.trim()], ["Description", (s) => s.preview.description.trim().length >= 30], ["Category chosen", (s) => Boolean(s.f.category)]];

/** Live preview of the listing, a readiness checklist and the save / publish buttons. */
export default function Preview({ s, colors, isEdit }) {
  const { fg, border, main } = colors;
  return (
    <Stack gap={1.6} sx={{ position: { lg: "sticky" }, top: { lg: 90 } }}>
      <SectionCard border={border}>
        <Typography sx={{ fontSize: 12, fontWeight: 800, letterSpacing: ".06em", color: fg.tertiary, mb: 1.4 }}>LIVE PREVIEW</Typography>
        <BookCover book={s.preview} sx={{ maxWidth: 190, mx: "auto" }} />
        <Box sx={{ textAlign: "center", mt: 1.6 }}>
          <Typography sx={{ fontWeight: 900, fontSize: 16, color: fg.primary, lineHeight: 1.3 }}>{s.preview.title || "Your book title"}</Typography>
          <Typography sx={{ fontSize: 13, color: fg.secondary }}>by {s.preview.author || "Author name"}</Typography>
          <Box sx={{ mt: 0.6 }}><PriceTag price={s.preview.price} color={fg.primary} /></Box>
        </Box>
      </SectionCard>
      <SectionCard border={border}>
        {CHECKS.map(([label, ok]) => {
          const done = Boolean(ok(s));
          return (
            <Stack key={label} direction="row" alignItems="center" gap={1} sx={{ py: 0.4 }}>
              <Box sx={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: done ? palette.success : "transparent", border: `2px solid ${done ? palette.success : border.primary}` }} />
              <Typography sx={{ fontSize: 13, fontWeight: 600, color: done ? fg.primary : fg.tertiary }}>{label}</Typography>
            </Stack>
          );
        })}
      </SectionCard>
      <Stack gap={1}>
        <PrimaryButton main={main} disabled={s.saving || (s.progress != null && s.progress < 100)} onClick={() => s.submit("published")}>{s.saving ? "Saving…" : isEdit ? "Save & publish" : "Publish book"}</PrimaryButton>
        <GhostButton main={main} fg={fg} border={border} onClick={() => !s.saving && s.submit("draft")}>Save as draft</GhostButton>
      </Stack>
    </Stack>
  );
}
