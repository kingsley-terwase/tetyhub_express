// @ts-nocheck
import { useEffect, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { booksApi, libraryApi } from "@/services/api";
import { useNotification } from "@/contexts/notification";

export const useBooks = (params) =>
  useQuery({ queryKey: ["books", "list", params], queryFn: () => booksApi.list(params), placeholderData: keepPreviousData });

export const useBook = (id) =>
  useQuery({ queryKey: ["books", "detail", String(id)], queryFn: () => booksApi.get(id), enabled: Boolean(id) });

export const useLibrary = () => useQuery({ queryKey: ["library"], queryFn: libraryApi.list });

/** Loads the PDF for the reader as a blob URL and cleans it up on exit. */
export function useBookFile(id, enabled) {
  const [state, setState] = useState({ url: null, error: false });
  useEffect(() => {
    if (!enabled || !id) return undefined;
    let dead = false;
    let created = null;
    booksApi.fileUrl(id)
      .then((url) => { if (dead) URL.revokeObjectURL(url); else { created = url; setState({ url, error: false }); } })
      .catch(() => !dead && setState({ url: null, error: true }));
    return () => { dead = true; if (created) URL.revokeObjectURL(created); };
  }, [id, enabled]);
  return state;
}

function useBookMutation(fn, message) {
  const qc = useQueryClient();
  const { success, error } = useNotification();
  return useMutation({
    mutationFn: fn,
    onSuccess: (data, vars) => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["library"] });
      if (message) success(message(data, vars));
    },
    onError: (e) => error(e?.message || "Something went wrong. Please try again."),
  });
}

export const useSaveBook = () =>
  useBookMutation(({ id, ...rest }) => (id ? booksApi.update(id, rest) : booksApi.create(rest)),
    (book) => (book.status === "published" ? "Your book is live on TetyHub Books" : "Draft saved"));

export const useBookStatus = () =>
  useBookMutation(({ id, status }) => booksApi.setStatus(id, status),
    (book) => (book.status === "published" ? "Book published" : "Book moved to drafts"));

export const useRemoveBook = () => useBookMutation((id) => booksApi.remove(id), () => "Book deleted");

export const useAcquireBook = () => useBookMutation((id) => libraryApi.acquire(id), null);
