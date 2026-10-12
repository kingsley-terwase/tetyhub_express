// @ts-nocheck
import { Box, Stack, InputBase, Checkbox, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Search24Regular } from "@fluentui/react-icons";

export default function Brand({ border, brandSearch, fg, handleToggleBrand, main, selectedBrands, setBrandSearch, visibleBrands }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel>BRAND</SectionLabel>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.8}
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm,
          px: 1.2,
          py: 0.6,
          mb: 1.2,
        }}
      >
        <Search24Regular style={{ fontSize: 15, color: fg.tertiary }} />
        <InputBase
          value={brandSearch}
          onChange={(e) => setBrandSearch(e.target.value)}
          placeholder="Search brands"
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            flexGrow: 1,
            color: fg.primary,
          }}
        />
      </Stack>
      <Stack gap={0.6}>
        {visibleBrands.map((b) => (
          <Stack
            key={b}
            direction="row"
            alignItems="center"
            gap={1}
            onClick={() => handleToggleBrand(b)}
            sx={{ cursor: "pointer" }}
          >
            <Checkbox
              size="small"
              checked={selectedBrands.includes(b)}
              sx={{
                p: 0,
                color: border.primary,
                "&.Mui-checked": { color: main.primary },
              }}
            />
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 13,
                color: fg.secondary,
              }}
            >
              {b}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
