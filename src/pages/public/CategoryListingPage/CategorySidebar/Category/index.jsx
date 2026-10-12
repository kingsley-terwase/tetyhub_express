// @ts-nocheck
import { Box, CircularProgress, Stack } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function Category({ activeCategory, bg, categories, categoriesLoading, fg, main, onSelectCategory }) {
  return (
    <Box>
      <SectionLabel>CATEGORY</SectionLabel>
      {categoriesLoading ? (
        <CircularProgress size={18} sx={{ color: main.primary }} />
      ) : (
        <Stack gap={0.3}>
          {categories.map((cat) => {
            const isActive = cat.name === activeCategory;
            return (
              <Box
                key={cat.id}
                onClick={() => onSelectCategory?.(cat.name)}
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 13.5,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? main.primary : fg.secondary,
                  cursor: "pointer",
                  py: 0.7,
                  px: 1,
                  borderRadius: radiusTokens.sm,
                  backgroundColor: isActive
                    ? `${main.primary}12`
                    : "transparent",
                  transition: "background-color 0.15s ease, color 0.15s ease",
                  "&:hover": { backgroundColor: bg.secondary },
                }}
              >
                {cat.name}
              </Box>
            );
          })}
        </Stack>
      )}
    </Box>
  );
}
