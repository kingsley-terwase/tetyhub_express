// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { LISTINGS } from "./data";

/** State, data and handlers for ListingsPage. */
export function useListingsPage() {
  const { fg, bg, border, main } = useColor();
  const [listings, setListings] = useState(LISTINGS);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const tabs = useMemo(
    () => [
      { key: "all", label: "All", count: listings.length },
      {
        key: "Live",
        label: "Live",
        count: listings.filter((l) => l.status === "Live").length,
      },
      {
        key: "Draft",
        label: "Draft",
        count: listings.filter((l) => l.status === "Draft").length,
      },
      {
        key: "Out of stock",
        label: "Out of stock",
        count: listings.filter((l) => l.status === "Out of stock").length,
      },
    ],
    [listings],
  );

  const filtered = listings.filter(
    (l) =>
      (filter === "all" || l.status === filter) &&
      l.title.toLowerCase().includes(search.toLowerCase()),
  );

  const saveListing = (form) => {
    if (editing) {
      setListings((ls) =>
        ls.map((l) => (l.id === editing.id ? { ...l, ...form } : l)),
      );
    } else {
      setListings((ls) => [
        {
          id: `l${Date.now()}`,
          status: "Live",
          orders: 0,
          image: LISTINGS[0].image,
          ...form,
        },
        ...ls,
      ]);
    }
    setEditing(null);
  };

  return { bg, border, deleting, editing, fg, filter, filtered, formOpen, listings, main, saveListing, search, setDeleting, setEditing, setFilter, setFormOpen, setListings, setSearch, tabs };
}
