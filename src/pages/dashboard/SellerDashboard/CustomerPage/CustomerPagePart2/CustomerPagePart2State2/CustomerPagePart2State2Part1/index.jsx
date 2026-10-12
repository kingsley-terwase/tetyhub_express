// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { Avatar, money, Pill } from "../../../../SellerUi";
import { COUNTRY_FLAG, TIER_TONE, SEGMENT_TONE } from "../../../data";
import RowIcon from "../../../RowIcon";
import { Eye24Regular, Mail24Regular } from "@fluentui/react-icons";

export default function CustomerPagePart2State2Part1({ border, fg, filtered, goToMessage, setViewing }) {
  return (
    <Box sx={{ display: { xs: "none", md: "block" } }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "minmax(0,1.8fr) minmax(0,0.9fr) minmax(0,0.7fr) minmax(0,0.9fr) minmax(0,0.8fr) minmax(0,1fr) 96px",
          px: 2.4,
          py: 1.4,
          gap: 1,
        }}
      >
        {[
          "Customer",
          "Country",
          "Orders",
          "Spent",
          "Tier",
          "Segment",
          "Actions",
        ].map((h) => (
          <Typography
            key={h}
            sx={{
              fontSize: 11.5,
              fontWeight: 700,
              color: fg.tertiary,
              textTransform: "uppercase",
            }}
          >
            {h}
          </Typography>
        ))}
      </Box>
      {filtered.map((c) => (
        <Box
          key={c.id}
          sx={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0,1.8fr) minmax(0,0.9fr) minmax(0,0.7fr) minmax(0,0.9fr) minmax(0,0.8fr) minmax(0,1fr) 96px",
            alignItems: "center",
            px: 2.4,
            py: 1.3,
            gap: 1,
            borderTop: `1px solid ${border.primary}`,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            gap={1.2}
            sx={{ minWidth: 0 }}
          >
            <Avatar name={c.name} />
            <Stack sx={{ minWidth: 0 }}>
              <Typography
                noWrap
                sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
              >
                {c.name}
              </Typography>
              <Typography
                noWrap
                sx={{ fontSize: 11.5, color: fg.tertiary }}
              >
                {c.email}
              </Typography>
            </Stack>
          </Stack>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            {COUNTRY_FLAG[c.country] || ""} {c.country}
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            {c.orders}
          </Typography>
          <Typography
            sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}
          >
            {money(c.spent)}
          </Typography>
          <Box>
            <Pill label={c.tier} tone={TIER_TONE[c.tier]} />
          </Box>
          <Box>
            <Pill label={c.segment} tone={SEGMENT_TONE[c.segment]} />
          </Box>
          <Stack direction="row" gap={0.4}>
            <RowIcon
              icon={Eye24Regular}
              fg={fg}
              onClick={() => setViewing(c)}
            />
            <RowIcon
              icon={Mail24Regular}
              fg={fg}
              onClick={() => goToMessage(c)}
            />
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
