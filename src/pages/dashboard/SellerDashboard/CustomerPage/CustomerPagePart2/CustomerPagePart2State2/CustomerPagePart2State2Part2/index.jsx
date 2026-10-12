// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { Avatar, money, Pill } from "../../../../SellerUi";
import { TIER_TONE, SEGMENT_TONE } from "../../../data";
import RowIcon from "../../../RowIcon";
import { Eye24Regular, Mail24Regular } from "@fluentui/react-icons";

export default function CustomerPagePart2State2Part2({ border, fg, filtered, goToMessage, setViewing }) {
  return (
    <Stack sx={{ display: { xs: "flex", md: "none" } }}>
      {filtered.map((c) => (
        <Stack
          key={c.id}
          gap={1.1}
          sx={{ p: 1.75, borderTop: `1px solid ${border.primary}` }}
        >
          <Stack
            direction="row"
            gap={1.1}
            alignItems="center"
            sx={{ minWidth: 0 }}
          >
            <Avatar name={c.name} />
            <Stack sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography
                noWrap
                sx={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: fg.primary,
                }}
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
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: fg.primary,
                flexShrink: 0,
              }}
            >
              {money(c.spent)}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction="row" gap={0.7}>
              <Pill label={c.tier} tone={TIER_TONE[c.tier]} />
              <Pill label={c.segment} tone={SEGMENT_TONE[c.segment]} />
            </Stack>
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
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
