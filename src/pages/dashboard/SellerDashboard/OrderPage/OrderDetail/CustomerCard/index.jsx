import { useState } from "react";
import { Stack, Divider, IconButton } from "@mui/material";
import { PersonRegular, EditRegular, PhoneRegular } from "@fluentui/react-icons";
import Section from "../Section";
import InfoRow from "../InfoRow";
import { useColor } from "@/contexts/color";
import { MOCK_CUSTOMER } from "./lib";

import ViewOnMap from "./ViewOnMap";
import CustomerCardPart3 from "./CustomerCardPart3";
import CustomerCardPart2 from "./CustomerCardPart2";
import CustomerCardPart1 from "./CustomerCardPart1";
export default function CustomerCard({ customer = MOCK_CUSTOMER }) {
  const { bg, fg, border } = useColor();
  const [expanded, setExpanded] = useState(false);
  const c = { ...MOCK_CUSTOMER, ...customer };

  return (
    <Section
      title="Customer Info"
      icon={PersonRegular}
      // @ts-ignore
      action={
        <IconButton size="small">
          <EditRegular fontSize={14} />
        </IconButton>
      }
    >
      <CustomerCardPart1 c={c} fg={fg} />

      <CustomerCardPart2 bg={bg} c={c} fg={fg} />

      <Divider sx={{ borderColor: border.primary, mb: 1.5 }} />

      <Stack gap={0.6} mb={1}>
        <InfoRow
          label="Phone"
          value={
            <Stack direction="row" alignItems="center" gap={0.5}>
              <PhoneRegular fontSize={12} />
              {c.phone}
            </Stack>
          }
        />
        <InfoRow label="Orders" value={c.orders} />
      </Stack>

      <CustomerCardPart3 expanded={expanded} fg={fg} setExpanded={setExpanded} />

      <ViewOnMap border={border} c={c} expanded={expanded} />
    </Section>
  );
}
