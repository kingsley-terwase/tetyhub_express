// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PageHeader } from "../data";
import { NAV } from "./data";
import GeneralSection from "./GeneralSection";
import FeesSection from "./FeesSection";
import CategoriesSection from "./CategoriesSection";
import TeamSection from "./TeamSection";
import NotificationsSection from "./NotificationsSection";

export default function AdminSettingsPage() {
  const { fg, bg, border, main } = useColor();
  const [section, setSection] = useState("general");

  return (
    <Box>
      <PageHeader
        title="Settings"
        subtitle="Platform configuration and admin team."
      />

      {/* ---- Horizontal pill tabs ---- */}
      <Box
        sx={{
          mb: { xs: 2.4, md: 3 },
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        <Stack
          direction="row"
          gap={0.5}
          sx={{
            display: "inline-flex",
            p: 0.5,
            backgroundColor: bg.secondary,
            border: `1px solid ${border.primary}`,
            borderRadius: 999,
          }}
        >
          {NAV.map((n) => {
            const active = n.key === section;
            const Icon = n.icon;
            return (
              <Stack
                key={n.key}
                direction="row"
                alignItems="center"
                gap={0.7}
                onClick={() => setSection(n.key)}
                sx={{
                  px: { xs: 1.5, sm: 1.9 },
                  py: 0.95,
                  borderRadius: 999,
                  cursor: "pointer",
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                  backgroundColor: active ? main.primary : "transparent",
                  boxShadow: active ? `0 2px 10px 0 ${main.primary}40` : "none",
                  transition:
                    "background-color 0.18s ease, box-shadow 0.18s ease",
                  "&:hover": !active
                    ? { backgroundColor: `${fg.secondary}14` }
                    : undefined,
                }}
              >
                <Icon
                  style={{
                    fontSize: 15,
                    color: active ? "#fff" : fg.secondary,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: active ? 700 : 600,
                    color: active ? "#fff" : fg.secondary,
                  }}
                >
                  {n.label}
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Box>

      {/* ---- Content ---- */}
      <Box sx={{ minWidth: 0, width: "100%" }}>
        {section === "general" && <GeneralSection fg={fg} border={border} />}
        {section === "fees" && <FeesSection fg={fg} border={border} />}
        {section === "categories" && (
          <CategoriesSection fg={fg} border={border} main={main} />
        )}
        {section === "team" && (
          <TeamSection fg={fg} border={border} main={main} />
        )}
        {section === "notifications" && (
          <NotificationsSection fg={fg} border={border} main={main} />
        )}
      </Box>
    </Box>
  );
}
