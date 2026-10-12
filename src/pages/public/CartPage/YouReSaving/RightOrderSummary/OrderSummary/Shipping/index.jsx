// @ts-nocheck
import { Stack } from "@mui/material";
import Row from "../../../../Row";
import { money } from "../../../../lib";
import { Info24Regular } from "@fluentui/react-icons";

export default function Shipping({ discount, fg, itemCount, main, shippingFee, subtotal }) {
  return (
    <Stack gap={1.1} sx={{ mb: 1.6 }}>
      <Row
        label={`Subtotal (${itemCount} item${itemCount === 1 ? "" : "s"})`}
        value={money(subtotal)}
        fg={fg}
      />
      {discount > 0 && (
        <Row
          label="Discount"
          value={`− ${money(discount)}`}
          fg={fg}
          accent={main.primary}
        />
      )}
      <Row
        label={
          <Stack direction="row" alignItems="center" gap={0.4}>
            Shipping <Info24Regular style={{ fontSize: 13, color: fg.tertiary }} />
          </Stack>
        }
        value={
          shippingFee == null
            ? "Calculated at checkout"
            : shippingFee > 0
              ? money(shippingFee)
              : "Free"
        }
        fg={fg}
        accent={shippingFee === 0 ? main.primary : undefined}
      />
    </Stack>
  );
}
