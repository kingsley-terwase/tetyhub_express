// @ts-nocheck
import { Stack, Box } from "@mui/material";
import { FAQ_CATEGORIES } from "../../data";
import { radiusTokens } from "@/lib/theme";

export default function CategoryTabs({ activeCategory, border, fg, main, query, setActiveCategory, setOpenIndex }) {
  return (
    !query.trim() && (
      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1}
        justifyContent="center"
        sx={{ mb: 3.5 }}
      >
        {FAQ_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.key;
          return (
            <Box
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key);
                setOpenIndex(0);
              }}
              sx={{
                border: `1px solid ${active ? main.primary : border.primary}`,
                backgroundColor: active ? main.primary : "transparent",
                color: active ? "#fff" : fg.primary,
                borderRadius: radiusTokens.full ?? 999,
                px: 1.8,
                py: 0.8,
                fontSize: 12.5,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {cat.label}
            </Box>
          );
        })}
      </Stack>
    )
  );
}
