// @ts-nocheck
import { Stack } from "@mui/material";
import { ModalField } from "../../../SellerUi";

export default function ListingFormModalPart2({ border, fg, form, setForm }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      gap={1.4}
      sx={{ minWidth: 0 }}
    >
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <ModalField
          label={form.type === "Service" ? "Starting price (₦)" : "Price (₦)"}
          value={form.price}
          onChange={(v) => setForm({ ...form, price: v })}
          placeholder="12000"
          fg={fg}
          border={border}
        />
      </Stack>
      {form.type === "Product" && (
        <Stack sx={{ flex: 1, minWidth: 0 }}>
          <ModalField
            label="Stock quantity"
            value={form.stock}
            onChange={(v) => setForm({ ...form, stock: v })}
            placeholder="20"
            fg={fg}
            border={border}
          />
        </Stack>
      )}
    </Stack>
  );
}
