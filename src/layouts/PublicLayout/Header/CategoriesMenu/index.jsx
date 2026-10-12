// @ts-nocheck

import { ClickAwayListener } from "@mui/material";

import { useCategoriesMenu } from "./useCategoriesMenu";
import Categories from "./Categories";

export default function CategoriesMenu() {
  const { active, activeCategories, activeSubcategories, bg, border, fg, handleCategoryClick, handleSubcategoryClick, loading, main, open, setActiveId, setOpen } = useCategoriesMenu();

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Categories active={active} activeCategories={activeCategories} activeSubcategories={activeSubcategories} bg={bg} border={border} fg={fg} handleCategoryClick={handleCategoryClick} handleSubcategoryClick={handleSubcategoryClick} loading={loading} main={main} open={open} setActiveId={setActiveId} setOpen={setOpen} />
    </ClickAwayListener>
  );
}