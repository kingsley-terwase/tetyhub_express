// @ts-nocheck
import DeliveryMethodRow from "../../DeliveryMethodRow";
import { Box24Regular, Home24Regular } from "@fluentui/react-icons";
import { formatDateRange } from "../../lib";

export default function DeliveryReturnsPart2({ border, countdownLabel, fg, main }) {
  return (
    <>
    <DeliveryMethodRow
            icon={Box24Regular}
            title="Pickup Station"
            fee={1000}
            dateRange={formatDateRange(5, 1)}
            countdownLabel={countdownLabel}
            fg={fg}
            main={main}
            border={border}
          />
          <DeliveryMethodRow
            icon={Home24Regular}
            title="Door Delivery"
            fee={1600}
            dateRange={formatDateRange(5, 1)}
            countdownLabel={countdownLabel}
            fg={fg}
            main={main}
            border={border}
          />
    </>
  );
}
