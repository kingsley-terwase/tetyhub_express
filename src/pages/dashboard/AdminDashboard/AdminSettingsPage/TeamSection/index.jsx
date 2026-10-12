// @ts-nocheck
import { SectionCard } from "../../data";
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import SectionTitle from "../SectionTitle";
import { TEAM } from "../data";

function TeamSection({ fg, border, main }) {
  return (
    <SectionCard noPadding>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        gap={1}
        sx={{ p: { xs: 1.75, sm: 2.4 }, flexWrap: "wrap" }}
      >
        <SectionTitle
          title="Team & roles"
          subtitle="Who has access to this admin dashboard."
          fg={fg}
          noMargin
        />
        <Box
          sx={{
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.8,
            py: 1,
            fontSize: 12.5,
            fontWeight: 700,
            fontFamily: typefaces.primary,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          Invite admin
        </Box>
      </Stack>
      <Stack>
        {TEAM.map((t) => (
          <Stack
            key={t.email}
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
            <Stack
              direction="row"
              alignItems="center"
              gap={1.2}
              sx={{ minWidth: 0 }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  backgroundColor: `${main.primary}18`,
                  color: main.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </Box>
              <Stack sx={{ minWidth: 0 }}>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                  noWrap
                >
                  {t.name}
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: fg.tertiary }} noWrap>
                  {t.email}
                </Typography>
              </Stack>
            </Stack>
            <Box
              sx={{
                fontSize: 11.5,
                fontWeight: 700,
                color: fg.secondary,
                border: `1px solid ${border.primary}`,
                borderRadius: 999,
                px: 1.2,
                py: 0.5,
                flexShrink: 0,
                whiteSpace: "nowrap",
              }}
            >
              {t.role}
            </Box>
          </Stack>
        ))}
      </Stack>
    </SectionCard>
  );
}

export default TeamSection;
