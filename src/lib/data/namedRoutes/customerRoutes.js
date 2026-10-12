import { GlanceRegular, ShoppingBagRegular } from "@fluentui/react-icons";

export const customerRoutes = {
  "/dashboard/customer": {
      label: "Overview",
      icon: GlanceRegular,
    },
  "/dashboard/customer/orders": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
  "/dashboard/customer/orders/:id": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
};
