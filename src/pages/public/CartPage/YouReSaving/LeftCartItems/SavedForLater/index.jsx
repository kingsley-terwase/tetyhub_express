// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { money } from "../../../lib";
import { Delete24Regular } from "@fluentui/react-icons";

export default function SavedForLater({ bg, border, fg, main, moveToCart, pendingId, removeSaved, saved }) {
  return (
    saved.length > 0 && (
      <Box sx={{ mt: 4 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 15,
            fontWeight: 700,
            color: fg.primary,
            mb: 1.5,
          }}
        >
          Saved for later ({saved.length})
        </Typography>
        <Stack gap={1.2}>
          {saved.map((it) => {
            const isPending = pendingId === it.id;
            return (
              <Stack
                key={it.id}
                direction="row"
                gap={1.5}
                alignItems="center"
                sx={{
                  border: `1px solid ${border.primary}`,
                  borderRadius: radiusTokens.md,
                  p: 1.4,
                  opacity: isPending ? 0.6 : 1,
                  pointerEvents: isPending ? "none" : "auto",
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: radiusTokens.sm ?? 8,
                    overflow: "hidden",
                    flexShrink: 0,
                    backgroundColor: bg.secondary,
                  }}
                >
                  {it.image && (
                    <Box
                      component="img"
                      src={it.image}
                      alt={it.title}
                      sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                </Box>
                <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: fg.primary,
                      lineHeight: 1.3,
                    }}
                  >
                    {it.title}
                  </Typography>
                  <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
                    {money(it.price)}
                  </Typography>
                </Stack>
                <Stack
                  direction="row"
                  gap={1.2}
                  alignItems="center"
                  sx={{ flexShrink: 0 }}
                >
                  <Typography
                    onClick={() => moveToCart(it)}
                    sx={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: main.primary,
                      cursor: "pointer",
                    }}
                  >
                    Move to cart
                  </Typography>
                  <Delete24Regular
                    onClick={() => removeSaved(it.id)}
                    style={{ fontSize: 16, color: fg.tertiary, cursor: "pointer" }}
                  />
                </Stack>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    )
  );
}
