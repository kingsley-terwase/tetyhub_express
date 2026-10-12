// @ts-nocheck
import { useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";
import { USER } from "../data";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";
import FormField from "../FormField";

function ProfileSection({ bg, fg, border, main }) {
  const [name, setName] = useState(USER.name);
  const [email, setEmail] = useState(USER.email);
  const [phone, setPhone] = useState(USER.phone);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <Box>
      <SectionHeader
        title="Account Management"
        subtitle="Update your personal details and password."
        fg={fg}
      />
      <SectionCard border={border} bg={bg}>
        <Typography
          sx={{ fontSize: 13, fontWeight: 700, color: fg.primary, mb: 1.6 }}
        >
          Personal details
        </Typography>
        <Stack gap={1.4}>
          <FormField
            label="Full name"
            value={name}
            onChange={setName}
            border={border}
            fg={fg}
          />
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4}>
            <FormField
              label="Email address"
              value={email}
              onChange={setEmail}
              border={border}
              fg={fg}
            />
            <FormField
              label="Phone number"
              value={phone}
              onChange={setPhone}
              border={border}
              fg={fg}
            />
          </Stack>
        </Stack>

        <Box sx={{ borderTop: `1px solid ${border.primary}`, my: 2.4 }} />

        <Typography
          sx={{ fontSize: 13, fontWeight: 700, color: fg.primary, mb: 1.6 }}
        >
          Change password
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} gap={1.4}>
          <FormField
            label="Current password"
            value={currentPw}
            onChange={setCurrentPw}
            type="password"
            border={border}
            fg={fg}
          />
          <FormField
            label="New password"
            value={newPw}
            onChange={setNewPw}
            type="password"
            border={border}
            fg={fg}
          />
        </Stack>

        <Stack direction="row" alignItems="center" gap={1.4} sx={{ mt: 2.4 }}>
          <Box
            onClick={() => setSaved(true)}
            sx={{
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.sm ?? 8,
              px: 2.4,
              py: 1.1,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Save changes
          </Box>
          {saved && (
            <Stack direction="row" alignItems="center" gap={0.5}>
              <CheckmarkCircle24Filled
                style={{ fontSize: 15, color: main.primary }}
              />
              <Typography
                sx={{ fontSize: 12, color: main.primary, fontWeight: 600 }}
              >
                Saved
              </Typography>
            </Stack>
          )}
        </Stack>
      </SectionCard>
    </Box>
  );
}

export default ProfileSection;
