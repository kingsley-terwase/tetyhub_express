import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBook, useSaveBook } from "@/Hooks/books";
import { imageToDataUrl } from "@/services/books/cover";
import { MAX_COVER_MB, MAX_PDF_MB, formatBytes } from "@/services/books/constants";
import { countPdfPages } from "@/services/books/pdf";

const EMPTY = { title: "", subtitle: "", author: "", description: "", category: "", language: "English", price: "0", tags: "" };

/** All state, validation and submit logic of the publish / edit book form. */
export function useBookForm(id) {
  const navigate = useNavigate();
  const { data: existing, isLoading } = useBook(id);
  const save = useSaveBook();
  const [f, setF] = useState(EMPTY);
  const [pdf, setPdf] = useState(null);
  const [pages, setPages] = useState(0);
  const [progress, setProgress] = useState(null);
  const [coverUrl, setCoverUrl] = useState(null);
  const [coverName, setCoverName] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!existing) return;
    const { title, subtitle, author, description, category, language, price, tags } = existing;
    setF({ title, subtitle, author, description, category, language, price: String(price), tags: (tags || []).join(", ") });
    setPages(existing.pages || 0);
    setCoverUrl(existing.coverUrl);
  }, [existing]);

  const set = (key) => (value) => { setF((p) => ({ ...p, [key]: value })); setErrors((p) => ({ ...p, [key]: undefined })); };

  const pickPdf = async (file) => {
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return setErrors((p) => ({ ...p, pdf: "Please choose a PDF file." }));
    if (file.size > MAX_PDF_MB * 1048576) return setErrors((p) => ({ ...p, pdf: `That file is ${formatBytes(file.size)}. The limit is ${MAX_PDF_MB} MB.` }));
    setErrors((p) => ({ ...p, pdf: undefined }));
    setPdf(file);
    setProgress(0);
    const tick = setInterval(() => setProgress((v) => Math.min(100, (v ?? 0) + 14)), 90);
    try { setPages(await countPdfPages(file)); } catch { setPages(0); }
    setTimeout(() => { clearInterval(tick); setProgress(100); }, 700);
  };

  const pickCover = async (file) => {
    if (!file.type.startsWith("image/")) return setErrors((p) => ({ ...p, cover: "Please choose an image (JPG or PNG)." }));
    if (file.size > MAX_COVER_MB * 1048576) return setErrors((p) => ({ ...p, cover: `Cover images must be under ${MAX_COVER_MB} MB.` }));
    try { setCoverUrl(await imageToDataUrl(file)); setCoverName(file.name); setErrors((p) => ({ ...p, cover: undefined })); }
    catch (e) { setErrors((p) => ({ ...p, cover: e.message })); }
  };

  const validate = () => {
    const e = {};
    if (!id && !pdf) e.pdf = "Upload your book as a PDF.";
    if (f.title.trim().length < 2) e.title = "Add the book’s title.";
    if (!f.author.trim()) e.author = "Add the author or pen name.";
    if (f.description.trim().length < 30) e.description = "Write at least a couple of sentences (30+ characters).";
    if (!f.category) e.category = "Choose a category.";
    if (!(Number(f.price) >= 0) || f.price === "") e.price = "Enter 0 for a free book, or a price in ₦.";
    setErrors((p) => ({ ...p, ...e }));
    return Object.keys(e).length === 0;
  };

  const submit = (status) => {
    if (status === "published" && !validate()) return;
    if (status === "draft" && (f.title.trim().length < 2 || (!id && !pdf))) { validate(); return; }
    const tags = f.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 8);
    const body = { id, ...f, title: f.title.trim(), author: f.author.trim(), description: f.description.trim(), price: Math.round(Number(f.price) || 0), tags, pages, coverUrl, status, ...(pdf ? { file: pdf } : {}) };
    save.mutate(body, { onSuccess: () => navigate("/dashboard/seller/books") });
  };

  const preview = { id: id || 0, ...f, price: Number(f.price) || 0, coverUrl, category: f.category || "Category" };
  return { f, set, errors, pdf, pages, progress, coverUrl, coverName, pickPdf, pickCover, submit, saving: save.isPending, loading: Boolean(id) && isLoading, existing, preview };
}
