// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { money, Pill } from "../../../../SellerUi";
import { STATUS_TONE } from "../../../data";
import RowIcon from "../../../RowIcon";
import { Edit24Regular, Delete24Regular } from "@fluentui/react-icons";

export default function MobileCards({ border, fg, filtered, setDeleting, setEditing, setFormOpen }) {
  return (
    <Stack sx={{ display: { xs: "flex", md: "none" } }}>
      {filtered.map((l) => (
        <Stack
          key={l.id}
          gap={1}
          sx={{ p: 1.75, borderTop: `1px solid ${border.primary}` }}
        >
          <Stack direction="row" gap={1.2} sx={{ minWidth: 0 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: radiusTokens.sm ?? 8,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={l.image}
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
            <Stack sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography
                noWrap
                sx={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: fg.primary,
                }}
              >
                {l.title}
              </Typography>
              <Typography
                noWrap
                sx={{ fontSize: 11.5, color: fg.tertiary }}
              >
                {l.category} · {l.type}
              </Typography>
            </Stack>
            <Typography
              sx={{
                fontSize: 13.5,
                fontWeight: 700,
                color: fg.primary,
                flexShrink: 0,
              }}
            >
              {money(l.price)}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Pill label={l.status} tone={STATUS_TONE[l.status]} />
            <Stack direction="row" gap={0.6}>
              <RowIcon
                icon={Edit24Regular}
                fg={fg}
                onClick={() => {
                  setEditing(l);
                  setFormOpen(true);
                }}
              />
              <RowIcon
                icon={Delete24Regular}
                fg={fg}
                danger
                onClick={() => setDeleting(l)}
              />
            </Stack>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
