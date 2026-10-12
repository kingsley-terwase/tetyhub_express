// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { Heart24Regular, Delete24Regular } from "@fluentui/react-icons";
import { money } from "../../../../../../../lib";

export default function FreeShippingX({ border, fg, it, main, moveToSaved, removeItem, setQty }) {
  return (
    <Stack sx={{ flexGrow: 1, minWidth: 0 }} gap={0.4}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 14,
          fontWeight: 700,
          color: fg.primary,
          lineHeight: 1.35,
        }}
      >
        {it.title}
      </Typography>
      {it.variant && (
        <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
          {it.variant}
        </Typography>
      )}
      {it.freeShipping && (
        <Typography
          sx={{ fontSize: 12, color: main.primary, fontWeight: 600 }}
        >
          Free shipping
        </Typography>
      )}
    
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
        sx={{ mt: 1 }}
      >
        {/* qty stepper */}
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            overflow: "hidden",
          }}
        >
          <Box
            onClick={() => setQty(it, -1)}
            sx={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 16,
              color: fg.secondary,
              userSelect: "none",
            }}
          >
            −
          </Box>
          <Typography
            sx={{
              width: 30,
              textAlign: "center",
              fontSize: 13,
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            {it.qty}
          </Typography>
          <Box
            onClick={() => setQty(it, 1)}
            sx={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 16,
              color: fg.secondary,
              userSelect: "none",
            }}
          >
            +
          </Box>
        </Stack>
    
        {/* actions */}
        <Stack direction="row" alignItems="center" gap={1.5}>
          <Stack
            direction="row"
            alignItems="center"
            gap={0.4}
            onClick={() => moveToSaved(it)}
            sx={{ cursor: "pointer" }}
          >
            <Heart24Regular style={{ fontSize: 15, color: fg.tertiary }} />
            <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
              Save for later
            </Typography>
          </Stack>
          <Delete24Regular
            onClick={() => removeItem(it)}
            style={{ fontSize: 17, color: fg.tertiary, cursor: "pointer" }}
          />
        </Stack>
    
        {/* price */}
        <Stack alignItems="flex-end" sx={{ ml: "auto" }}>
          {it.originalPrice && it.originalPrice > it.price && (
            <Typography
              sx={{
                fontSize: 11.5,
                color: fg.tertiary,
                textDecoration: "line-through",
              }}
            >
              {money(it.originalPrice * it.qty)}
            </Typography>
          )}
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 14.5,
              fontWeight: 800,
              color: fg.primary,
            }}
          >
            {money(it.price * it.qty)}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
}
