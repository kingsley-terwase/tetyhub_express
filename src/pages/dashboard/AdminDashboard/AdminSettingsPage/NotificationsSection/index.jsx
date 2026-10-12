// @ts-nocheck
import { useState } from "react";
import { SectionCard } from "../../data";
import { Box, Stack, Typography, Switch } from "@mui/material";
import SectionTitle from "../SectionTitle";

function NotificationsSection({ fg, border, main }) {
  const [prefs, setPrefs] = useState({
    newSeller: true,
    flaggedListing: true,
    disputes: true,
    payouts: false,
    weeklyDigest: true,
  });

  const toggle = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const rows = [
    {
      key: "newSeller",
      label: "New seller applications",
      hint: "Get notified the moment someone applies to sell.",
    },
    {
      key: "flaggedListing",
      label: "Flagged listings",
      hint: "Alert when a listing is auto-flagged for review.",
    },
    {
      key: "disputes",
      label: "Order disputes",
      hint: "Immediate alert when a buyer opens a dispute.",
    },
    {
      key: "payouts",
      label: "Payout completions",
      hint: "Confirmation once a payout batch finishes.",
    },
    {
      key: "weeklyDigest",
      label: "Weekly summary email",
      hint: "A recap of revenue, orders, and approvals.",
    },
  ];

  return (
    <SectionCard noPadding>
      <Box sx={{ p: { xs: 1.75, sm: 2.4 } }}>
        <SectionTitle
          title="Notifications"
          subtitle="What this admin account gets alerted about."
          fg={fg}
          noMargin
        />
      </Box>
      <Stack>
        {rows.map((r) => (
          <Stack
            key={r.key}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={1.4}
            sx={{
              px: { xs: 1.75, sm: 2.4 },
              py: 1.4,
              borderTop: `1px solid ${border.primary}`,
            }}
          >
            <Stack sx={{ minWidth: 0 }}>
              <Typography
                sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
              >
                {r.label}
              </Typography>
              <Typography sx={{ fontSize: 11.5, color: fg.tertiary, mt: 0.2 }}>
                {r.hint}
              </Typography>
            </Stack>
            <Switch
              checked={prefs[r.key]}
              onChange={() => toggle(r.key)}
              sx={{
                flexShrink: 0,
                "& .MuiSwitch-switchBase.Mui-checked": { color: main.primary },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: main.primary,
                },
              }}
            />
          </Stack>
        ))}
      </Stack>
    </SectionCard>
  );
}

export default NotificationsSection;
