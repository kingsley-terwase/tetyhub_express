// @ts-nocheck
import { Box, CircularProgress, Stack } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function Subcategory({ activeCategoryObj, activeSubcategory, bg, border, fg, main, onSelectSubcategory, relevantSubcategories, subcategoriesLoading }) {
  return (
    activeCategoryObj && relevantSubcategories.length > 0 && (
      <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
        <SectionLabel>SUBCATEGORY</SectionLabel>
        {subcategoriesLoading ? (
          <CircularProgress size={18} sx={{ color: main.primary }} />
        ) : (
          <Stack gap={0.3}>
            {relevantSubcategories.map((sub) => {
              const isActive = sub.slug === activeSubcategory;
              return (
                <Box
                  key={sub.id}
                  onClick={() => onSelectSubcategory?.(sub.slug)}
                  sx={{
                    fontFamily: typefaces.primary,
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? main.primary : fg.secondary,
                    cursor: "pointer",
                    py: 0.6,
                    px: 1,
                    borderRadius: radiusTokens.sm,
                    backgroundColor: isActive
                      ? `${main.primary}12`
                      : "transparent",
                    "&:hover": { backgroundColor: bg.secondary },
                  }}
                >
                  {sub.name}
                </Box>
              );
            })}
          </Stack>
        )}
      </Box>
    )
  );
}
