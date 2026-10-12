// @ts-nocheck
import { Box } from "@mui/material";
import StatChip from "../../StatChip";
import { ORDERS, SAMPLE_PRODUCTS, VOUCHERS, SELLERS } from "../../data";

export default function OverviewSectionPart1({ border, fg, main, setActiveSection }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" },
        gap: 1.2,
        mb: 3,
      }}
    >
      <StatChip
        label="Orders"
        value={ORDERS.length}
        onClick={() => setActiveSection("orders")}
        border={border}
        fg={fg}
        main={main}
      />
      <StatChip
        label="Wishlist"
        value={SAMPLE_PRODUCTS.length}
        onClick={() => setActiveSection("wishlist")}
        border={border}
        fg={fg}
        main={main}
      />
      <StatChip
        label="Vouchers"
        value={VOUCHERS.filter((v) => !v.used).length}
        onClick={() => setActiveSection("vouchers")}
        border={border}
        fg={fg}
        main={main}
      />
      <StatChip
        label="Followed"
        value={SELLERS.length}
        onClick={() => setActiveSection("sellers")}
        border={border}
        fg={fg}
        main={main}
      />
    </Box>
  );
}
