// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { ChevronDown16Regular } from "@fluentui/react-icons";

export default function ProductsFound({ activeCategory, fg, setSortOpen, totalCount }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", sm: "center" }}
      gap={1}
      sx={{ mb: 2 }}
    >
      <Stack direction="row" alignItems="baseline" gap={1}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: { xs: 15, md: 22 },
            fontWeight: 800,
            color: fg.primary,
          }}
        >
          {activeCategory?.name || "Products"}
        </Typography>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.tertiary }}
        >
          ({totalCount.toLocaleString()} products found)
        </Typography>
      </Stack>
    
      <Stack
        direction="row"
        alignItems="center"
        gap={0.5}
        onClick={() => setSortOpen((s) => !s)}
        sx={{ cursor: "pointer" }}
      >
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            fontWeight: 600,
            color: fg.primary,
          }}
        >
          Sort by: Popularity
        </Typography>
        <ChevronDown16Regular
          style={{ fontSize: 13, color: fg.secondary }}
        />
      </Stack>
    </Stack>
  );
}
