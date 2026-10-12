// @ts-nocheck
import { useState } from "react";
import { useColor } from "@/contexts/color";
import { SectionCard } from "../../data";
import { Stack, Box } from "@mui/material";
import SectionTitle from "../SectionTitle";
import SettingsField from "../SettingsField";
import SaveBar from "../SaveBar";

function GeneralSection({ fg, border }) {
  const [platform, setPlatform] = useState("TetyHub");
  const [supportEmail, setSupportEmail] = useState("support@tetyhub.com");
  const [currency, setCurrency] = useState("NGN (₦)");
  const [timezone, setTimezone] = useState("Africa/Lagos (WAT)");
  const { main } = useColor();

  return (
    <SectionCard>
      <SectionTitle
        title="General"
        subtitle="Basic details about your marketplace."
        fg={fg}
      />
      <Stack gap={1.8} sx={{ mt: 2 }}>
        <SettingsField
          label="Platform name"
          value={platform}
          onChange={setPlatform}
          border={border}
          fg={fg}
        />
        <SettingsField
          label="Support email"
          hint="Buyers and sellers reach you here."
          value={supportEmail}
          onChange={setSupportEmail}
          border={border}
          fg={fg}
        />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={1.4}
          sx={{ minWidth: 0 }}
        >
          <Box sx={{ flex: 1 }}>
            <SettingsField
              label="Default currency"
              value={currency}
              onChange={setCurrency}
              border={border}
              fg={fg}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <SettingsField
              label="Timezone"
              value={timezone}
              onChange={setTimezone}
              border={border}
              fg={fg}
            />
          </Box>
        </Stack>
      </Stack>
      <SaveBar main={main} />
    </SectionCard>
  );
}

export default GeneralSection;
