// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { LISTINGS } from "./data";

/** State, data and handlers for ListingModerationPage. */
export function useListingModerationPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("flagged");
  const [query, setQuery] = useState("");
  const [listings, setListings] = useState(LISTINGS);

  const counts = useMemo(
    () => ({
      pending: listings.filter((l) => l.status === "pending").length,
      flagged: listings.filter((l) => l.status === "flagged").length,
      approved: listings.filter((l) => l.status === "approved").length,
      rejected: listings.filter((l) => l.status === "rejected").length,
    }),
    [listings],
  );

  const filtered = listings.filter(
    (l) =>
      l.status === tab &&
      (l.title.toLowerCase().includes(query.toLowerCase()) ||
        l.seller.toLowerCase().includes(query.toLowerCase())),
  );

  const setStatus = (id, status) =>
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l)),
    );

  return { border, counts, fg, filtered, main, query, setQuery, setStatus, setTab, tab };
}
