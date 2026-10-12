// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { usePublicCategories } from "@/Hooks/categories";
import { usePublicProducts } from "@/Hooks/public_products";
import { useState, useEffect } from "react";
import { PER_PAGE } from "./data";

/** State, data and handlers for CategoryListingPage. */
export function useCategoryListingPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const { categories, fetchCategories } = usePublicCategories();
  // NOTE: usePublicProducts returns this array as `product` (singular) —
  // renamed to `products` on destructure so the rest of this file reads
  // correctly as "a list", without needing to touch the hook itself.
  const { products, pagination, loading, fetchProducts } =
    usePublicProducts();

  const [activeCategory, setActiveCategory] = useState(null); // { id, name }
  const [sortOpen, setSortOpen] = useState(false);
  const [page, setPage] = useState(1);

  // Load the category list once on mount.
  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once categories arrive, default to the first one — mirrors the old
  // hardcoded "Electronics" default without hardcoding an id.
  useEffect(() => {
    if (!activeCategory && categories.length > 0) {
      setActiveCategory({ id: categories[0].id, name: categories[0].name });
    }
  }, [categories, activeCategory]);

  // Re-fetch products whenever the active category or page changes.
  useEffect(() => {
    if (!activeCategory) return;
    fetchProducts({
      category_id: activeCategory.id,
      limit: PER_PAGE,
      offset: (page - 1) * PER_PAGE,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, page]);

  const handleSelectCategory = (cat) => {
    // CategorySidebar currently passes a category name string — resolve it
    // back to the full { id, name } object. If you update CategorySidebar
    // to pass the whole category object instead, simplify this to
    // setActiveCategory(cat) directly.
    const match = categories.find((c) => c.name === cat);
    if (match) setActiveCategory({ id: match.id, name: match.name });
    setPage(1); // reset to page 1 whenever the category changes
  };

  const totalPages = pagination?.total_pages || 1;
  const totalCount = pagination?.total || 0;

  return { activeCategory, bg, border, categories, fg, handleSelectCategory, loading, main, page, products, setPage, setSortOpen, totalCount, totalPages };
}
