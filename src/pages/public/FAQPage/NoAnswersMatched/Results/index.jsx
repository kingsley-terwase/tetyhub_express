// @ts-nocheck
import { Typography, Stack, Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { fadeUp } from "../../data";
import { ChevronDown24Regular } from "@fluentui/react-icons";

export default function Results({ border, fg, filtered, openIndex, query, setOpenIndex }) {
  return (
    filtered.length === 0 ? (
      <Typography
        sx={{
          textAlign: "center",
          fontSize: 13.5,
          color: fg.tertiary,
          py: 4,
        }}
      >
        No answers matched "{query}" — try a different search or chat with
        support below.
      </Typography>
    ) : (
      <Stack gap={1} sx={{ mb: 4 }}>
        {filtered.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <Box
              key={item.q}
              sx={{
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.md,
                overflow: "hidden",
                animation: `${fadeUp} 0.25s ease-out both`,
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                sx={{ px: 2, py: 1.6, cursor: "pointer" }}
              >
                <Typography
                  sx={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: fg.primary,
                    pr: 1.5,
                  }}
                >
                  {item.q}
                </Typography>
                <ChevronDown24Regular
                  style={{
                    fontSize: 16,
                    color: fg.tertiary,
                    flexShrink: 0,
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </Stack>
              {isOpen && (
                <Box
                  sx={{
                    px: 2,
                    pb: 1.8,
                    animation: `${fadeUp} 0.2s ease-out both`,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: fg.secondary,
                      lineHeight: 1.65,
                    }}
                  >
                    {item.a}
                  </Typography>
                </Box>
              )}
            </Box>
          );
        })}
      </Stack>
    )
  );
}
