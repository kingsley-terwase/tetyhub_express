// @ts-nocheck

import { useEffect } from "react";
import { Box, ClickAwayListener } from "@mui/material";

import { useCategoriesMenu } from "./useCategoriesMenu";
import Categories from "./Categories";

export default function CategoriesMenu() {
  const { active, activeCategories, activeSubcategories, bg, border, fg, handleCategoryClick, handleSubcategoryClick, loading, main, open, setActiveId, setOpen } = useCategoriesMenu();

  // Esc closes the dropdown too.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    // ClickAwayListener needs a child that can hold a DOM ref — `Categories` is a plain function
    // component, so it must be wrapped in a Box or the outside-click is never detected.
    <ClickAwayListener onClickAway={() => open && setOpen(false)}>
      <Box>
        <Categories active={active} activeCategories={activeCategories} activeSubcategories={activeSubcategories} bg={bg} border={border} fg={fg} handleCategoryClick={handleCategoryClick} handleSubcategoryClick={handleSubcategoryClick} loading={loading} main={main} open={open} setActiveId={setActiveId} setOpen={setOpen} />
      </Box>
    </ClickAwayListener>
  );
}
