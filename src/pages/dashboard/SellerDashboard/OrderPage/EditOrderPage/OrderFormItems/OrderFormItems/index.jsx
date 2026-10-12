import { useState } from "react";
import { Box } from "@mui/material";

import { catalog } from "../data";
import NoProductsAdded from "./NoProductsAdded";
import NoProductsFound from "./NoProductsFound";
import OrderFormItemsPart1 from "./OrderFormItemsPart1";
import Products from "./Products";

/**
 * @param {{
 *   items:      import("../../UseOrderForm").OrderItem[],
 *   error:      string | undefined,
 *   onAdd:      (item: import("../../UseOrderForm").OrderItem) => void,
 *   onRemove:   (id: string) => void,
 *   onQtyChange:(id: string, qty: number) => void,
 *   fg:         any,
 *   bg:         any,
 *   border:     any,
 *   main:       any,
 * }} props
 */
function OrderFormItems({
  items,
  error,
  onAdd,
  onRemove,
  onQtyChange,
  fg,
  bg,
  border,
  main,
}) {
  const [search, setSearch] = useState("");

  const results = catalog.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()),
  );

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: bg.secondary,
      "& fieldset": { borderColor: border.primary },
    },
    "& input": { color: fg.primary, fontSize: 13 },
  };

  return (
    <Box>
      <Products error={error} fg={fg} main={main} />

      <OrderFormItemsPart1 fg={fg} inputSx={inputSx} search={search} setSearch={setSearch} />

      <NoProductsFound bg={bg} border={border} fg={fg} main={main} onAdd={onAdd} results={results} search={search} setSearch={setSearch} />

      <NoProductsAdded border={border} fg={fg} items={items} main={main} onQtyChange={onQtyChange} onRemove={onRemove} />
    </Box>
  );
}

export default OrderFormItems;
