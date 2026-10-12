// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useAdmins } from "@/Hooks/admins";
import { useState, useEffect } from "react";
import { PAGE_SIZE } from "./data";

/** State, data and handlers for AdminsPage. */
export function useAdminsPage() {
    const { fg, bg, border, main } = useColor();
    const { fetchAdmins, admins, total, loading } = useAdmins();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [offset, setOffset] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingAdmin, setEditingAdmin] = useState(null);

    const load = () => fetchAdmins({ offset, limit: PAGE_SIZE, search, status });

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [offset, status]);

    // Debounced search — waits for a pause in typing rather than firing on every keystroke.
    useEffect(() => {
        const id = setTimeout(() => {
            setOffset(0);
            load();
        }, 400);
        return () => clearTimeout(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const handleAdd = () => {
        setEditingAdmin(null);
        setModalOpen(true);
    };

    const handleEdit = (admin) => {
        setEditingAdmin(admin);
        setModalOpen(true);
    };

    const page = Math.floor(offset / PAGE_SIZE) + 1;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return { admins, bg, border, editingAdmin, fg, handleAdd, handleEdit, load, loading, main, modalOpen, offset, page, search, setModalOpen, setOffset, setSearch, setStatus, status, total, totalPages };
}
