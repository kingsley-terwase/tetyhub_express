import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { agents } from "./lib";
import { usePagination } from "@/lib/pagination.js";

/** State, data and handlers for AiPage. */
export function useAiPage() {
  const { bg, fg, border, main } = useColor();

  const [selected, setSelected] = useState(/** @type {string[]} */ ([]));
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [data, setData] = useState(agents);
  const [modalOpen, setModalOpen] = useState(false);
  const [savingAgent, setSavingAgent] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(
    /** @type {typeof agents[number] | null} */ (null),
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
      data.filter((a) => {
        const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || a.status === filter;
        return matchSearch && matchFilter;
      }),
    [data, search, filter],
  );

  const pg = usePagination({ data: filtered, defaultPerPage: 5 });

  /** @param {string} id */
  const toggleOne = (id) =>
    setSelected((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    );

  /** @param {string} id */
  const toggleAgent = (id) =>
    setData((prev) =>
      prev.map((a) =>
        a.id !== id
          ? a
          : { ...a, status: a.status === "running" ? "idle" : "running" },
      ),
    );

  /** @param {import("./Modal/CreateModalPage/UseAgentForm").AgentForm} form */
  const handleSave = async (form) => {
    setSavingAgent(true);

    await new Promise((r) => setTimeout(r, 800));
    console.log("new agent", form);
    setSavingAgent(false);
    setModalOpen(false);
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: bg.secondary,
      "& fieldset": { borderColor: border.primary },
    },
    "& input, & .MuiSelect-select": { color: fg.primary, fontSize: 14 },
  };

  return { bg, border, deleteItem, deleteLoading, deleteOpen, fg, filter, filtered, handleConfirmDelete, handleSave, inputSx, main, modalOpen, pg, savingAgent, search, selected, setDeleteItem, setDeleteOpen, setFilter, setModalOpen, setSearch, toggleAgent, toggleOne };
}
