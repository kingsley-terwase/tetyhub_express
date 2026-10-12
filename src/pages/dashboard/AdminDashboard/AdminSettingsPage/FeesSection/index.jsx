// @ts-nocheck
import { useState } from "react";
import { useColor } from "@/contexts/color";
import { SectionCard } from "../../data";
import { Stack, Box } from "@mui/material";
import SectionTitle from "../SectionTitle";
import SettingsField from "../SettingsField";
import SaveBar from "../SaveBar";

function FeesSection({ fg, border }) {
  const [fee, setFee] = useState("1.5");
  const [minPayout, setMinPayout] = useState("5000");
  const [schedule, setSchedule] = useState("Weekly, every Friday");
  const { main } = useColor();

  return (
    <SectionCard>
      <SectionTitle
        title="Fees & payouts"
        subtitle="What TetyHub charges and when sellers get paid."
        fg={fg}
      />
      <Stack gap={1.8} sx={{ mt: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={1.4}
          sx={{ minWidth: 0 }}
        >
          <Box sx={{ flex: 1 }}>
            <SettingsField
              label="Service fee (%)"
              hint="Charged on top of every order subtotal."
              value={fee}
              onChange={setFee}
              border={border}
              fg={fg}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <SettingsField
              label="Minimum payout (₦)"
              value={minPayout}
              onChange={setMinPayout}
              border={border}
              fg={fg}
            />
          </Box>
        </Stack>
        <SettingsField
          label="Payout schedule"
          value={schedule}
          onChange={setSchedule}
          border={border}
          fg={fg}
        />
      </Stack>
      <SaveBar main={main} />
    </SectionCard>
  );
}

export default FeesSection;
