// @ts-nocheck
import { SectionCard } from "../../data";
import { Box, Typography, Stack } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { ArrowUp24Regular, ArrowDown24Regular } from "@fluentui/react-icons";

export default function CategoryDisplayOrder({ border, categories, fg, move, tab }) {
  return (
    tab === "categories" && (
      <SectionCard noPadding>
        <Box sx={{ px: { xs: 1.75, sm: 2.4 }, py: 1.8 }}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 14,
              color: fg.primary,
            }}
          >
            Category display order
          </Typography>
          <Typography sx={{ fontSize: 11.5, color: fg.tertiary, mt: 0.3 }}>
            Controls the order categories appear in on browse and homepage
            navigation.
          </Typography>
        </Box>
        <Stack>
          {categories.map((c, i) => (
            <Stack
              key={c}
              direction="row"
              alignItems="center"
              gap={1.4}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.3,
                borderTop: `1px solid ${border.primary}`,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  color: fg.tertiary,
                  width: 20,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: fg.primary,
                  flexGrow: 1,
                }}
              >
                {c}
              </Typography>
              <Stack direction="row" gap={0.4} sx={{ flexShrink: 0 }}>
                <Box
                  onClick={() => move(i, -1)}
                  sx={{
                    p: 0.6,
                    borderRadius: radiusTokens.sm ?? 8,
                    border: `1px solid ${border.primary}`,
                    cursor: i === 0 ? "not-allowed" : "pointer",
                    opacity: i === 0 ? 0.4 : 1,
                    display: "flex",
                  }}
                >
                  <ArrowUp24Regular
                    style={{ fontSize: 14, color: fg.secondary }}
                  />
                </Box>
                <Box
                  onClick={() => move(i, 1)}
                  sx={{
                    p: 0.6,
                    borderRadius: radiusTokens.sm ?? 8,
                    border: `1px solid ${border.primary}`,
                    cursor:
                      i === categories.length - 1 ? "not-allowed" : "pointer",
                    opacity: i === categories.length - 1 ? 0.4 : 1,
                    display: "flex",
                  }}
                >
                  <ArrowDown24Regular
                    style={{ fontSize: 14, color: fg.secondary }}
                  />
                </Box>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    )
  );
}
