import { Box, Stack, Typography } from "@mui/material";
import { Checkmark24Filled } from "@fluentui/react-icons";
import { Reveal } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";
import { PERKS } from "./data";

export default function Perks() {
  const { fg } = useColor();
  return (
    <Stack gap={2}>
      {PERKS.map((perk, i) => (
        <Reveal key={perk} delay={i * 70}>
          <Stack direction="row" gap={1.5} alignItems="flex-start">
            <Box sx={{ mt: 0.3, width: 24, height: 24, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.success }}><Checkmark24Filled style={{ fontSize: 14 }} /></Box>
            <Typography sx={{ fontSize: 16, lineHeight: 1.6, color: fg.primary }}>{perk}</Typography>
          </Stack>
        </Reveal>
      ))}
    </Stack>
  );
}
