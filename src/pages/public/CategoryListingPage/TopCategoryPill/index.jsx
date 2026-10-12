// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";

export default function TopCategoryPill({ activeCategory, border, categories, fg, handleSelectCategory, main }) {
  return (
    <Box
      sx={{
        borderBottom: `1px solid ${border.primary}`,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: 1.5,
      }}
    >
      <Stack direction="row" gap={3} sx={{ overflowX: "auto" }}>
        {categories.map((c) => (
          <Typography
            key={c.id}
            onClick={() => handleSelectCategory(c.name)}
            sx={{
              fontFamily: typefaces.display,
              fontSize: 13.5,
              fontWeight: 600,
              color:
                activeCategory?.id === c.id ? main.primary : fg.secondary,
              whiteSpace: "nowrap",
              cursor: "pointer",
              transition: "color 0.15s ease",
              "&:hover": { color: main.primary },
            }}
          >
            {c.name}
          </Typography>
        ))}
      </Stack>
    </Box>
  );
}
