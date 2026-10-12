// @ts-nocheck

import { Stack } from "@mui/material";

import { useCategorySidebar } from "./useCategorySidebar";
import SellerScore from "./SellerScore";
import ProductRating from "./ProductRating";
import DiscountPercentage from "./DiscountPercentage";
import Price from "./Price";
import Brand from "./Brand";
import TetyhubExpress from "./TetyhubExpress";
import Subcategory from "./Subcategory";
import Category from "./Category";

/**
 * `activeCategory` — the currently selected category name (string), same
 * contract as before.
 * `activeSubcategory` — optional, the currently selected subcategory slug.
 * `onSelectCategory(name)` — fires when a category is clicked.
 * `onSelectSubcategory(slug)` — fires when a subcategory is clicked.
 * `onFilterChange(filters)` — optional. Fires with
 * { brands, priceRange, discount, rating } whenever a filter changes, so a
 * parent page can fold it into fetchProducts(params). Unconfirmed which of
 * these the backend's /products/search actually accepts as query params —
 * the collection has no saved example with filters applied. Test each one
 * (min_price/max_price, brand, discount, rating are the likely names) before
 * relying on server-side filtering; until confirmed this only reports the
 * selection upward, it doesn't guarantee the backend acts on it.
 */
export default function CategorySidebar({
  activeCategory,
  activeSubcategory,
  onSelectCategory,
  onSelectSubcategory,
  onFilterChange,
}) {
  const { activeCategoryObj, bg, border, brandSearch, categories, categoriesLoading, discount, fg, handleApplyPrice, handleSelectDiscount, handleSelectRating, handleToggleBrand, main, priceRange, radioSx, rating, relevantSubcategories, selectedBrands, sellerScore, setBrandSearch, setPriceRange, setSellerScore, subcategoriesLoading, visibleBrands } = useCategorySidebar({ activeCategory, activeSubcategory, onSelectCategory, onSelectSubcategory, onFilterChange });

  return (
    <Stack
      gap={3}
      sx={{ width: 240, flexShrink: 0, display: { xs: "none", md: "flex" } }}
    >
      <Category activeCategory={activeCategory} bg={bg} categories={categories} categoriesLoading={categoriesLoading} fg={fg} main={main} onSelectCategory={onSelectCategory} />

      <Subcategory activeCategoryObj={activeCategoryObj} activeSubcategory={activeSubcategory} bg={bg} border={border} fg={fg} main={main} onSelectSubcategory={onSelectSubcategory} relevantSubcategories={relevantSubcategories} subcategoriesLoading={subcategoriesLoading} />

      <TetyhubExpress border={border} fg={fg} main={main} />

      <Brand border={border} brandSearch={brandSearch} fg={fg} handleToggleBrand={handleToggleBrand} main={main} selectedBrands={selectedBrands} setBrandSearch={setBrandSearch} visibleBrands={visibleBrands} />

      <Price border={border} fg={fg} handleApplyPrice={handleApplyPrice} main={main} priceRange={priceRange} setPriceRange={setPriceRange} />

      <DiscountPercentage border={border} discount={discount} fg={fg} handleSelectDiscount={handleSelectDiscount} radioSx={radioSx} />

      <ProductRating border={border} fg={fg} handleSelectRating={handleSelectRating} radioSx={radioSx} rating={rating} />

      <SellerScore border={border} fg={fg} radioSx={radioSx} sellerScore={sellerScore} setSellerScore={setSellerScore} />
    </Stack>
  );
}
