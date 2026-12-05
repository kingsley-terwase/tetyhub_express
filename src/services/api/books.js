// @ts-nocheck
/**
 * Books API — MOCK. Backed by browser storage so uploads, publishing, library and reading all work
 * end to end while the real endpoints are not ready. Every method is async and returns the shape the
 * UI needs, so swapping in the real API only means rewriting this one file (use `call`/`fetchResult`
 * like the other modules in this folder).
 */
import { OWNER_ID } from "@/services/books/constants";
import { buildPdf } from "@/services/books/pdf";
import { delFile, getFile, loadBooks, loadLibrary, putFile, saveBooks, saveLibrary } from "@/services/books/store";

const wait = (ms = 320) => new Promise((r) => setTimeout(r, ms));
const SORTERS = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  popular: (a, b) => b.reads - a.reads,
  rating: (a, b) => b.rating - a.rating,
  price_asc: (a, b) => a.price - b.price,
};
const find = (books, id) => books.find((b) => String(b.id) === String(id));
const patchBook = (id, fn) => {
  const books = loadBooks();
  const book = find(books, id);
  if (!book) throw new Error("Book not found");
  Object.assign(book, fn(book), { updatedAt: new Date().toISOString() });
  saveBooks(books);
  return book;
};

export const booksApi = {
  async list({ scope = "public", search = "", category = "all", sort = "newest", free = false, offset = 0, limit = 20 } = {}) {
    await wait();
    const q = search.trim().toLowerCase();
    let rows = loadBooks().filter((b) => (scope === "mine" ? b.ownerId === OWNER_ID : b.status === "published"));
    if (category !== "all") rows = rows.filter((b) => b.category === category);
    if (free) rows = rows.filter((b) => b.price === 0);
    if (q) rows = rows.filter((b) => [b.title, b.subtitle, b.author, ...(b.tags || [])].join(" ").toLowerCase().includes(q));
    rows = [...rows].sort(SORTERS[sort] || SORTERS.newest);
    return { data: rows.slice(offset, offset + limit), total: rows.length, hasNextPage: offset + limit < rows.length };
  },

  async get(id) {
    await wait(220);
    const book = find(loadBooks(), id);
    if (!book) throw new Error("This book could not be found.");
    return book;
  },

  async create({ file, ...fields }) {
    await wait(650);
    const id = Date.now();
    const now = new Date().toISOString();
    const book = { rating: 0, ratingCount: 0, reads: 0, sales: 0, tags: [], excerpt: [], ...fields, id, ownerId: OWNER_ID, fileName: file.name, fileSize: file.size, createdAt: now, updatedAt: now };
    await putFile(id, file);
    saveBooks([book, ...loadBooks()]);
    return book;
  },

  async update(id, { file, ...fields }) {
    await wait(650);
    if (file) await putFile(id, file);
    return patchBook(id, () => ({ ...fields, ...(file ? { fileName: file.name, fileSize: file.size } : {}) }));
  },

  async setStatus(id, status) {
    await wait(300);
    return patchBook(id, () => ({ status }));
  },

  async remove(id) {
    await wait(300);
    saveBooks(loadBooks().filter((b) => String(b.id) !== String(id)));
    const lib = loadLibrary();
    delete lib[id];
    saveLibrary(lib);
    await delFile(id);
    return { id };
  },

  /** A blob: URL the reader can show. Caller must revoke it. Seeded books get a generated demo PDF. */
  async fileUrl(id) {
    await wait(200);
    let blob = await getFile(id);
    if (!blob) {
      const book = find(loadBooks(), id);
      if (!book) throw new Error("This book could not be found.");
      blob = buildPdf(book);
      await putFile(id, blob);
    }
    return URL.createObjectURL(blob);
  },

  recordRead(id) {
    try { patchBook(id, (b) => ({ reads: b.reads + 1 })); } catch { /* book was removed */ }
  },
};

export const libraryApi = {
  async list() {
    await wait(250);
    const lib = loadLibrary();
    const books = loadBooks();
    return Object.keys(lib)
      .map((id) => ({ book: find(books, id), at: lib[id].at, paid: lib[id].paid }))
      .filter((e) => e.book)
      .sort((a, b) => b.at.localeCompare(a.at))
      .map((e) => ({ ...e.book, acquiredAt: e.at, paid: e.paid }));
  },

  /** Adds a book to the reader's library (free) or "buys" it (demo payment, nothing is charged). */
  async acquire(id) {
    const book = find(loadBooks(), id);
    if (!book) throw new Error("This book could not be found.");
    await wait(book.price > 0 ? 1100 : 350);
    const lib = loadLibrary();
    if (!lib[id]) {
      lib[id] = { at: new Date().toISOString(), paid: book.price };
      saveLibrary(lib);
      patchBook(id, (b) => ({ sales: b.sales + 1 }));
    }
    return lib[id];
  },
};
