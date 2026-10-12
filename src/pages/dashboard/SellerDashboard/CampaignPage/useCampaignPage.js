import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { campaigns } from "./lib";
import { usePagination } from "@/lib/pagination";

/** State, data and handlers for CampaignPage. */
export function useCampaignPage() {
  const { bg, fg, border, main } = useColor();
  const [selected, setSelected] = useState(/** @type {string[]} */ ([]));
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(
    /** @type {typeof campaigns[number] | null} */ (null),
  );
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleConfirmDelete = () => {
    if (!deleteItem) return;

    setDeleteLoading(true);

    setTimeout(() => {
      console.log("deleted:", deleteItem.id);
      setDeleteLoading(false);
      setDeleteOpen(false);
      setDeleteItem(null);
    }, 800);
  };

  const filtered = useMemo(
    () =>
      campaigns.filter((c) => {
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || c.status === filter;
        return matchSearch && matchFilter;
      }),
    [search, filter],
  );

  const pg = usePagination({ data: filtered, defaultPerPage: 5 });

  /** @param {string} id */
  const toggleOne = (id) =>
    setSelected((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    );

  const handleCreate = (/** @type {any} */ draft) => {
    console.log("new campaign:", draft);
  };

  const handleEdit = (/** @type {any} */ draft) => {
    console.log("updated campaign:", draft);
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: bg.secondary,
      "& fieldset": { borderColor: border.primary },
    },
    "& input, & .MuiSelect-select": { color: fg.primary, fontSize: 14 },
  };

  return { bg, border, createOpen, deleteItem, deleteLoading, deleteOpen, editOpen, fg, filter, filtered, handleConfirmDelete, handleCreate, handleEdit, inputSx, main, pg, search, selected, setCreateOpen, setDeleteItem, setDeleteOpen, setEditOpen, setFilter, setSearch, toggleOne };
}
