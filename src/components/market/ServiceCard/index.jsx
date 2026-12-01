import { paths } from "@/lib/slug";
import { Box, Stack, Typography } from "@mui/material";
import { Clock24Regular, Location24Regular, ShieldCheckmark24Filled } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { formatNaira } from "@/config/platform";
import { useColor } from "@/contexts/color";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";
import SmartImage from "../SmartImage";
import Stars from "../Stars";

/** Service tile: photo, provider (verified), rating, location/time and a "from ₦" price. */
export default function ServiceCard({ service, width }) {
  const navigate = useNavigate();
  const { bg, fg, border, theme } = useColor();
  const open = () => navigate(paths.service(service), { state: { service } });

  return (
    <Box onClick={open} className="th-lift th-zoom" role="link" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && open()}
      sx={{ width, cursor: "pointer", overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, "&:hover": { boxShadow: shadowColors[theme].lg, "& .th-book": { backgroundColor: palette.accent, color: "#fff" } } }}>
      <Box sx={{ position: "relative" }}>
        <SmartImage src={service.image} alt={service.title} ratio="4 / 3" />
        <Box sx={{ position: "absolute", top: 10, left: 10, display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.1, py: 0.35, borderRadius: radius.full, fontSize: 11.5, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>
          <ShieldCheckmark24Filled style={{ fontSize: 14 }} /> Verified pro
        </Box>
      </Box>
      <Stack gap={0.75} sx={{ p: 1.75 }}>
        <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.secondary }}>{service.providerName}</Typography>
        <Typography sx={{ minHeight: 44, fontFamily: typefaces.display, fontWeight: 800, fontSize: 15.5, lineHeight: 1.35, color: fg.primary, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{service.title}</Typography>
        <Stars value={service.rating} count={service.ratingCount} />
        <Stack direction="row" gap={1.5} sx={{ color: fg.tertiary }}>
          <Stack direction="row" alignItems="center" gap={0.4}><Location24Regular style={{ fontSize: 14 }} /><Typography sx={{ fontSize: 12 }}>{service.location}</Typography></Stack>
          <Stack direction="row" alignItems="center" gap={0.4}><Clock24Regular style={{ fontSize: 14 }} /><Typography sx={{ fontSize: 12 }}>{service.duration}</Typography></Stack>
        </Stack>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 1, mt: 0.5, borderTop: `1px solid ${border.secondary}` }}>
          <Box>
            <Typography sx={{ fontSize: 11, fontWeight: 700, color: fg.tertiary }}>FROM</Typography>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{formatNaira(service.startingPrice)}</Typography>
          </Box>
          <Box className="th-book" sx={{ px: 1.75, py: 0.8, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13, color: palette.primary, backgroundColor: "transparent", border: `1.5px solid ${palette.accent}`, transition: "all .25s" }}>Book now</Box>
        </Stack>
      </Stack>
    </Box>
  );
}
