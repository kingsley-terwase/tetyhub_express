// @ts-nocheck
import { useColor } from "@/contexts/color";
import { usePublicCategories, usePublicSubcategories } from "@/Hooks/public_products";
import { useState, useEffect } from "react";
import { DEFAULT_PRICE_RANGE, BRANDS } from "./data";

/** State, data and handlers for CategorySidebar. */
export function useCategorySidebar({
  activeCategory,
  activeSubcategory,
  onSelectCategory,
  onSelectSubcategory,
  onFilterChange,
}) {
  const { bg, fg, border, main } = useColor();

  const { categories, loading: categoriesLoading, fetchCategories } =
    usePublicCategories();
  const {
    subcategories,
    loading: subcategoriesLoading,
    fetchSubcategories,
  } = usePublicSubcategories();

  const [brandSearch, setBrandSearch] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState(DEFAULT_PRICE_RANGE);
  const [discount, setDiscount] = useState(null);
  const [rating, setRating] = useState(null);
  const [sellerScore, setSellerScore] = useState("80");

  useEffect(() => {
    fetchCategories();
    fetchSubcategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeCategoryObj = categories.find((c) => c.name === activeCategory);
  const relevantSubcategories = activeCategoryObj
    ? subcategories.filter((s) => s.category_id === activeCategoryObj.id)
    : [];

  const toggleBrand = (b) =>
    setSelectedBrands((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b],
    );

  const visibleBrands = BRANDS.filter((b) =>
    b.toLowerCase().includes(brandSearch.toLowerCase()),
  );

  const emitFilterChange = (overrides = {}) => {
    onFilterChange?.({
      brands: selectedBrands,
      priceRange,
      discount,
      rating,
      ...overrides,
    });
  };

  const handleApplyPrice = () => emitFilterChange({ priceRange });

  const handleToggleBrand = (b) => {
    toggleBrand(b);
    const next = selectedBrands.includes(b)
      ? selectedBrands.filter((x) => x !== b)
      : [...selectedBrands, b];
    emitFilterChange({ brands: next });
  };

  const handleSelectDiscount = (d) => {
    setDiscount(d);
    emitFilterChange({ discount: d });
  };

  const handleSelectRating = (r) => {
    setRating(r);
    emitFilterChange({ rating: r });
  };

  const radioSx = {
    p: 0,
    color: border.primary,
    "&.Mui-checked": { color: main.primary },
    "& .MuiSvgIcon-root": { fontSize: 18 },
  };

  return { activeCategoryObj, bg, border, brandSearch, categories, categoriesLoading, discount, fg, handleApplyPrice, handleSelectDiscount, handleSelectRating, handleToggleBrand, main, priceRange, radioSx, rating, relevantSubcategories, selectedBrands, sellerScore, setBrandSearch, setPriceRange, setSellerScore, subcategoriesLoading, visibleBrands };
}
