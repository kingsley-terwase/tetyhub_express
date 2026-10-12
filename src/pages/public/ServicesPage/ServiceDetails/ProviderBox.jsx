import { Box, Stack, Typography } from "@mui/material";
import { Clock24Regular, ShieldCheckmark24Filled, Star24Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Provider summary under the title. */
export default function ProviderBox({ service }) {
  const { bg, fg, border } = useColor();
  return (
    <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap" sx={{ p: 2, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Box sx={{ width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", fontFamily: typefaces.display, fontWeight: 900, fontSize: 22, color: "#fff", backgroundColor: palette.primary }}>{service.providerName[0]}</Box>
      <Box sx={{ flexGrow: 1 }}>
        <Stack direction="row" alignItems="center" gap={0.75}>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 17, color: fg.primary }}>{service.providerName}</Typography>
          {service.verified && <ShieldCheckmark24Filled style={{ fontSize: 18, color: palette.primary }} />}
        </Stack>
        <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{service.location} · {service.completedJobs}+ jobs completed</Typography>
      </Box>
      <Stack gap={0.5} sx={{ color: fg.secondary }}>
        <Stack direction="row" alignItems="center" gap={0.5}><Star24Filled style={{ fontSize: 16, color: palette.accent }} /><Typography sx={{ fontWeight: 800, fontSize: 14 }}>{service.rating.toFixed(1)} ({service.ratingCount})</Typography></Stack>
        <Stack direction="row" alignItems="center" gap={0.5}><Clock24Regular style={{ fontSize: 16 }} /><Typography sx={{ fontSize: 13 }}>{service.responseTime}</Typography></Stack>
      </Stack>
    </Stack>
  );
}
