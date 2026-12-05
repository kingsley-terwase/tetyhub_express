import { Box, Stack, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { BOOK_CATEGORIES, BOOK_LANGUAGES, MAX_COVER_MB, MAX_PDF_MB, formatBytes } from "@/services/books/constants";
import { GhostButton, PageHeader, SectionCard, Select } from "../SellerUi";
import Field from "./Field";
import FileDrop from "./FileDrop";
import FormSkeleton from "./FormSkeleton";
import Preview from "./Preview";
import { useBookForm } from "./useBookForm";

function Heading({ n, title, fg }) {
  return <Typography sx={{ fontWeight: 800, fontSize: 15, color: fg.primary, mb: 1.4 }}>{n}. {title}</Typography>;
}

export default function BookFormPage() {
  const { id } = useParams();
  const colors = useColor();
  const { fg, border, main } = colors;
  const navigate = useNavigate();
  const s = useBookForm(id);
  const { f, set, errors } = s;
  const isEdit = Boolean(id);
  const pdfMeta = s.pdf ? `${formatBytes(s.pdf.size)}${s.pages ? ` · ${s.pages} pages` : ""}` : "";

  return (
    <Box>
      <PageHeader fg={fg} title={isEdit ? "Edit book" : "Publish a book"} subtitle="Upload your PDF, tell readers about it and set your price."
        action={<GhostButton main={main} fg={fg} border={border} onClick={() => navigate("/dashboard/seller/books")}>Back to books</GhostButton>} />
      {s.loading ? <FormSkeleton /> : (
        <Box sx={{ display: "grid", gap: 2.4, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: "1fr 320px" } }}>
          <Stack gap={2}>
            <SectionCard border={border}>
              <Heading n={1} title="Your manuscript" fg={fg} />
              <FileDrop colors={colors} accept="application/pdf,.pdf" file={s.pdf || (s.existing && { name: s.existing.fileName })} progress={s.progress} error={errors.pdf} onPick={s.pickPdf}
                meta={s.pdf ? pdfMeta : s.existing ? `${formatBytes(s.existing.fileSize)}${s.pages ? ` · ${s.pages} pages` : ""}` : ""}
                title="Drop your PDF here, or click to browse" hint={`PDF only, up to ${MAX_PDF_MB} MB`} />
            </SectionCard>
            <SectionCard border={border}>
              <Heading n={2} title="Cover image (optional)" fg={fg} />
              <FileDrop colors={colors} accept="image/*" file={s.coverUrl && { name: s.coverName || "Current cover" }} meta="Cover ready" error={errors.cover} onPick={s.pickCover}
                title="Add a cover" hint={`JPG or PNG, portrait works best, under ${MAX_COVER_MB} MB. We’ll design one if you skip this.`} />
            </SectionCard>
            <SectionCard border={border}>
              <Heading n={3} title="Book details" fg={fg} />
              <Field colors={colors} required label="Title" value={f.title} onChange={set("title")} error={errors.title} placeholder="e.g. The Lagos Founder" />
              <Field colors={colors} label="Subtitle" value={f.subtitle} onChange={set("subtitle")} placeholder="Optional" />
              <Field colors={colors} required label="Author / pen name" value={f.author} onChange={set("author")} error={errors.author} />
              <Field colors={colors} required multiline minRows={5} label="Description" value={f.description} onChange={set("description")} error={errors.description} hint="What is the book about, and who is it for?" />
              <Stack direction={{ xs: "column", sm: "row" }} gap={1.6} sx={{ mb: 1.8 }}>
                <Stack gap={0.6} sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>Category <span style={{ color: "#d92d20" }}>*</span></Typography>
                  <Select value={f.category} onChange={set("category")} border={border} fg={fg} options={[{ value: "", label: "Choose a category" }, ...BOOK_CATEGORIES.map((c) => ({ value: c, label: c }))]} />
                  {errors.category && <Typography sx={{ fontSize: 12, color: "#d92d20", fontWeight: 600 }}>{errors.category}</Typography>}
                </Stack>
                <Stack gap={0.6} sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>Language</Typography>
                  <Select value={f.language} onChange={set("language")} border={border} fg={fg} options={BOOK_LANGUAGES.map((l) => ({ value: l, label: l }))} />
                </Stack>
              </Stack>
              <Field colors={colors} required label="Price (₦)" type="number" value={f.price} onChange={set("price")} error={errors.price} hint="Enter 0 to give the book away free." inputProps={{ min: 0, "aria-label": "Price" }} />
              <Field colors={colors} label="Tags" value={f.tags} onChange={set("tags")} hint="Separate with commas, e.g. startups, leadership" />
            </SectionCard>
          </Stack>
          <Preview s={s} colors={colors} isEdit={isEdit} />
        </Box>
      )}
    </Box>
  );
}
