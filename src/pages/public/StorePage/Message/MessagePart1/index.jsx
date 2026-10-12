// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { REVIEWS } from "../../data";
import { radiusTokens, typefaces, palette, spacingTokens } from "@/lib/theme";
import { Star24Filled } from "@fluentui/react-icons";
import OfferingCard from "../../OfferingCard";

export default function MessagePart1({ border, fg, filtered, tab }) {
  return (
    tab === "reviews" ? (
      <Stack gap={2} sx={{ pb: 8, maxWidth: 560 }}>
        {REVIEWS.map((r) => (
          <Stack
            key={r.name}
            direction="row"
            gap={1.5}
            sx={{
              p: 2,
              borderRadius: radiusTokens.md,
              border: `1px solid ${border.primary}`,
            }}
          >
            <Box
              component="img"
              src={`https://images.unsplash.com/photo-${r.avatar}?auto=format&fit=crop&w=80&q=70`}
              alt={r.name}
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
            <Stack gap={0.4}>
              <Stack direction="row" alignItems="center" gap={1}>
                <Typography
                  sx={{
                    fontFamily: typefaces.primary,
                    fontSize: 13,
                    fontWeight: 700,
                    color: fg.primary,
                  }}
                >
                  {r.name}
                </Typography>
                <Stack direction="row" gap={0.1}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star24Filled
                      key={i}
                      style={{
                        fontSize: 11,
                        color: i < r.rating ? palette.warning : "#d1d5db",
                      }}
                    />
                  ))}
                </Stack>
              </Stack>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 13,
                  color: fg.secondary,
                }}
              >
                {r.quote}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Stack>
    ) : (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: spacingTokens.md,
          pb: 8,
        }}
      >
        {filtered.map((item) => (
          <OfferingCard key={item.id} item={item} />
        ))}
      </Box>
    )
  );
}
