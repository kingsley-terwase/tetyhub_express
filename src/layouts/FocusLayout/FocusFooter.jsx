import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { identity } from "@/config/brand";
import { palette } from "@/lib/theme";

const LINKS = [["Help centre", "/support"], ["FAQ", "/faq"], ["Contact us", "/contact"], ["Terms & policies", "/policies"]];

/** One quiet line instead of the full marketing footer. */
export default function FocusFooter() {
  const { fg, border, bg } = useColor();
  const navigate = useNavigate();
  return (
    <Box component="footer" sx={{ mt: "auto", backgroundColor: bg.tertiary, borderTop: `1px solid ${border.secondary}` }}>
      <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" justifyContent="space-between" gap={1.5} sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, py: 2.5 }}>
        <Typography sx={{ fontSize: 13, color: fg.tertiary }}>© {new Date().getFullYear()} {identity.name}. All rights reserved.</Typography>
        <Stack direction="row" gap={2.5} flexWrap="wrap" justifyContent="center">
          {LINKS.map(([label, to]) => (
            <Typography key={to} onClick={() => navigate(to)} sx={{ fontSize: 13, fontWeight: 600, color: fg.secondary, cursor: "pointer", "&:hover": { color: palette.primary } }}>{label}</Typography>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
