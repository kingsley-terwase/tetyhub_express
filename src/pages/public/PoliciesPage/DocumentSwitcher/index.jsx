// @ts-nocheck
import { Stack, Box } from "@mui/material";
import { DOCS } from "../data";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function DocumentSwitcher({ bg, border, docKey, fg, main, setDocKey }) {
  return (
    <Stack
      direction="row"
      flexWrap="wrap"
      justifyContent="center"
      gap={1}
      sx={{ px: 3, mb: 5 }}
    >
      {Object.entries(DOCS).map(([key, d]) => (
        <Box
          key={key}
          onClick={() => setDocKey(key)}
          sx={{
            px: 2,
            py: 0.9,
            borderRadius: radiusTokens.full ?? 999,
            cursor: "pointer",
            fontFamily: typefaces.primary,
            fontSize: 13.5,
            fontWeight: 700,
            color: docKey === key ? "#fff" : fg.secondary,
            backgroundColor: docKey === key ? main.primary : bg.secondary,
            border: `1px solid ${docKey === key ? main.primary : border.primary}`,
            transition: "all 0.2s ease",
          }}
        >
          {d.label}
        </Box>
      ))}
    </Stack>
  );
}
