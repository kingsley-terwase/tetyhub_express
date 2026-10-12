// @ts-nocheck
import CustomerFormModal from "../../Modal/CustomerFormModal";

export default function CustomerPagePart3({ addOpen, bg, border, fg, main, setAddOpen, setCustomers }) {
  return (
    <CustomerFormModal
      open={addOpen}
      onClose={() => setAddOpen(false)}
      onSave={(form) =>
        setCustomers((cs) => [
          {
            id: `c${Date.now()}`,
            orders: 0,
            spent: 0,
            tier: "Bronze",
            segment: "New",
            recentOrders: [],
            ...form,
          },
          ...cs,
        ])
      }
      fg={fg}
      bg={bg}
      border={border}
      main={main}
    />
  );
}
