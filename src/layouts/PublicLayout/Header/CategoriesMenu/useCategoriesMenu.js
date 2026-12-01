// @ts-nocheck
import { useColor } from "@/contexts/color";
import { paths } from "@/lib/slug";
import { useNavigate } from "react-router-dom";
import { usePublicCategories } from "@/Hooks/categories";
import { usePublicSubcategories } from "@/Hooks/sub_categories";
import { useState, useEffect, useMemo } from "react";

/** State, data and handlers for CategoriesMenu. */
export function useCategoriesMenu() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const { fetchCategories, categories, loading: loadingCategories } = usePublicCategories();
  const { fetchSubcategories, subcategories, loading: loadingSubcategories } = usePublicSubcategories();

  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    fetchCategories({ offset: 0, limit: 20 });
    fetchSubcategories({ offset: 0, limit: 100 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!activeId && categories.length > 0) setActiveId(categories[0].id);
  }, [categories, activeId]);

  const activeCategories = categories.filter((c) => c.status);
  const active = activeCategories.find((c) => c.id === activeId) ?? activeCategories[0];

  // No confirmed server-side filter param for this endpoint, so filtering
  // happens here once subcategories are loaded.
  const activeSubcategories = useMemo(
    () => subcategories.filter((s) => s.status && s.category_id === active?.id),
    [subcategories, active]
  );

  const loading = loadingCategories || loadingSubcategories;

  const handleCategoryClick = (category) => {
    setOpen(false);
    navigate(paths.category(category));
  };

  const handleSubcategoryClick = (subcategory) => {
    setOpen(false);
    const parent = categories.find((c) => c.id === subcategory.category_id);
    navigate(`${parent ? paths.category(parent) : "/categories"}?subcategory=${subcategory.slug}`);
  };

  return { active, activeCategories, activeSubcategories, bg, border, fg, handleCategoryClick, handleSubcategoryClick, loading, main, open, setActiveId, setOpen };
}
