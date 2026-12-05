import { SEED_BOOKS } from "./seed";

const META = "th_books_v1";
const LIB = "th_library_v1";
const FILES = "th_books_files";

const read = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {
    throw new Error("Browser storage is full. Remove a book or use a smaller cover image.");
  }
};

export const loadBooks = () => {
  const saved = read(META, null);
  if (saved) return saved;
  write(META, SEED_BOOKS);
  return SEED_BOOKS;
};
export const saveBooks = (books) => write(META, books);
export const loadLibrary = () => read(LIB, {});
export const saveLibrary = (lib) => write(LIB, lib);

/* PDFs are too big for localStorage, so they live in IndexedDB (with an in-memory fallback). */
const memory = new Map();
const open = () => new Promise((resolve, reject) => {
  if (!("indexedDB" in window)) return reject(new Error("IndexedDB unavailable"));
  const req = indexedDB.open(FILES, 1);
  req.onupgradeneeded = () => req.result.createObjectStore("files");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
const run = async (mode, fn) => {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction("files", mode);
    const req = fn(t.objectStore("files"));
    t.oncomplete = () => resolve(req?.result);
    t.onerror = () => reject(t.error);
  });
};

export const putFile = async (id, blob) => {
  memory.set(String(id), blob);
  try { await run("readwrite", (s) => s.put(blob, String(id))); } catch { /* memory copy still works this session */ }
};
export const getFile = async (id) => {
  try { const blob = await run("readonly", (s) => s.get(String(id))); if (blob) return blob; } catch { /* fall through */ }
  return memory.get(String(id)) || null;
};
export const delFile = async (id) => {
  memory.delete(String(id));
  try { await run("readwrite", (s) => s.delete(String(id))); } catch { /* nothing to remove */ }
};
