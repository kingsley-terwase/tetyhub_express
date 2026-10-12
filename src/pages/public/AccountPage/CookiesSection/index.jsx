// @ts-nocheck
import { useState } from "react";
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";
import TogglePreference from "../TogglePreference";

function CookiesSection({ bg, fg, border, main }) {
  const [prefs, setPrefs] = useState({
    analytics: true,
    marketing: false,
    personalization: true,
  });

  return (
    <Box>
      <SectionHeader
        title="Cookie Preferences"
        subtitle="Control how TetyHub uses cookies on this device."
        fg={fg}
      />
      <SectionCard border={border} bg={bg}>
        <TogglePreference
          label="Essential"
          description="Required for login, cart, and checkout to work."
          checked
          disabled
          border={border}
          fg={fg}
          main={main}
          onChange={() => {}}
        />
        <TogglePreference
          label="Analytics"
          description="Helps us understand how the platform is used."
          checked={prefs.analytics}
          onChange={(v) => setPrefs({ ...prefs, analytics: v })}
          border={border}
          fg={fg}
          main={main}
        />
        <TogglePreference
          label="Marketing"
          description="Used to personalize ads on other sites."
          checked={prefs.marketing}
          onChange={(v) => setPrefs({ ...prefs, marketing: v })}
          border={border}
          fg={fg}
          main={main}
        />
        <Box sx={{ "& > div": { borderBottom: "none" } }}>
          <TogglePreference
            label="Personalization"
            description="Tailors recommendations to your activity."
            checked={prefs.personalization}
            onChange={(v) => setPrefs({ ...prefs, personalization: v })}
            border={border}
            fg={fg}
            main={main}
          />
        </Box>
      </SectionCard>
      <Box
        sx={{
          mt: 1.6,
          backgroundColor: main.primary,
          color: "#fff",
          borderRadius: radiusTokens.sm ?? 8,
          px: 2.2,
          py: 1,
          fontSize: 13,
          fontWeight: 700,
          cursor: "pointer",
          width: "fit-content",
        }}
      >
        Save preferences
      </Box>
    </Box>
  );
}

export default CookiesSection;
