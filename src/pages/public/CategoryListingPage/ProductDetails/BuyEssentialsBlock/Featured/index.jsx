// @ts-nocheck
import { Stack, Box, Typography, IconButton } from "@mui/material";
import { radiusTokens, typefaces, palette } from "@/lib/theme";
import { Share24Regular, Heart24Filled, Heart24Regular } from "@fluentui/react-icons";

export default function Featured({ PRODUCT, fg, main, setWishlisted, wishlisted }) {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
    >
      {PRODUCT.isFeatured && (
        <Box
          sx={{
            px: 1,
            py: 0.3,
            borderRadius: radiusTokens.sm,
            backgroundColor: main.primary,
            width: "fit-content",
          }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 10.5,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            Featured
          </Typography>
        </Box>
      )}
      <Stack direction="row" gap={0.5}>
        <IconButton size="small" aria-label="Share">
          <Share24Regular style={{ fontSize: 18, color: fg.tertiary }} />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => setWishlisted((w) => !w)}
          aria-label="Wishlist"
        >
          {wishlisted ? (
            <Heart24Filled style={{ fontSize: 20, color: palette.danger }} />
          ) : (
            <Heart24Regular style={{ fontSize: 20, color: fg.tertiary }} />
          )}
        </IconButton>
      </Stack>
    </Stack>
  );
}
