// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { money, Pill } from "../../../../SellerUi";
import { STATUS_TONE } from "../../../data";
import RowIcon from "../../../RowIcon";
import { Edit24Regular, Delete24Regular } from "@fluentui/react-icons";

export default function DesktopTable({ border, fg, filtered, setDeleting, setEditing, setFormOpen }) {
  return (
    <Box sx={{ display: { xs: "none", md: "block" } }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "minmax(0,2.2fr) minmax(0,1fr) minmax(0,0.9fr) minmax(0,0.9fr) minmax(0,0.9fr) 100px",
          px: 2.4,
          py: 1.4,
          gap: 1,
        }}
      >
        {[
          "Listing",
          "Category",
          "Type",
          "Price",
          "Status",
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
      {filtered.map((l) => (
        <Box
          key={l.id}
          sx={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0,2.2fr) minmax(0,1fr) minmax(0,0.9fr) minmax(0,0.9fr) minmax(0,0.9fr) 100px",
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
            <Box
              sx={{
                width: 40,
                height: 40,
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
            <Typography
              noWrap
              sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
            >
              {l.title}
            </Typography>
          </Stack>
          <Typography noWrap sx={{ fontSize: 12.5, color: fg.secondary }}>
            {l.category}
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            {l.type}
          </Typography>
          <Typography
            sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}
          >
            {money(l.price)}
          </Typography>
          <Box>
            <Pill label={l.status} tone={STATUS_TONE[l.status]} />
          </Box>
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
        </Box>
      ))}
    </Box>
  );
}
