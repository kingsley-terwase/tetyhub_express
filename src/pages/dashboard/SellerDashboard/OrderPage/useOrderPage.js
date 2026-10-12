import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth.js";
import { getRoleKey, getRoleBasePath } from "@/lib/roles.js";
import { useState, useMemo } from "react";
import { orders } from "./lib";
import { usePagination } from "@/lib/pagination.js";

/** State, data and handlers for OrderPage. */
export function useOrderPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const { permission } = useAuthStore.getState();
  // @ts-ignore
  const role = getRoleKey(permission);
  const isSeller = role === "seller";
  // @ts-ignore
  const base = getRoleBasePath(permission);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [risk, setRisk] = useState("all");
  const [selected, setSelected] = useState([]);

  /** toggle select */
  const toggleOne = (/** @type {string} */ id) =>
    // @ts-ignore
    setSelected((p) =>
      // @ts-ignore
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    );

  /** filtering */
  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.customer.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus = status === "all" || o.status === status;
      const matchRisk = risk === "all" || o.risk === risk;

      return matchSearch && matchStatus && matchRisk;
    });
  }, [search, status, risk]);

  const pg = usePagination({
    data: filtered,
    defaultPerPage: 5,
  });

  return { base, bg, border, fg, filtered, isSeller, main, navigate, pg, risk, search, selected, setRisk, setSearch, setStatus, status, toggleOne };
}
