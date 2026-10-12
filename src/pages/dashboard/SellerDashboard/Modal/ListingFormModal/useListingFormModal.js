// @ts-nocheck
import { useState, useEffect } from "react";
import { CATEGORIES } from "./data";

/** State, data and handlers for ListingFormModal. */
export function useListingFormModal({
  open,
  onClose,
  initial,
  onSave,
  fg,
  bg,
  border,
  main,
}) {
  const isEdit = Boolean(initial);
  const [form, setForm] = useState({
    title: "",
    type: "Service",
    category: CATEGORIES[0],
    price: "",
    stock: "",
    description: "",
  });

  useEffect(() => {
    if (open)
      setForm(
        initial
          ? { ...initial }
          : {
              title: "",
              type: "Service",
              category: CATEGORIES[0],
              price: "",
              stock: "",
              description: "",
            },
      );
  }, [open, initial]);

  const canSave = form.title.trim() && form.price.trim();

  return { canSave, form, isEdit, setForm };
}
