import { Box, Stack, Typography } from "@mui/material";
import { Chat24Regular, Mail24Regular } from "@fluentui/react-icons";
import { identity } from "@/config/brand";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";

/** WhatsApp + email — always available, even to guests. */
export default function ContactOptions() {
  const { fg } = useColor();
  const items = [
    { icon: Chat24Regular, title: "WhatsApp", text: identity.supportHours, href: `https://wa.me/${identity.whatsapp}`, tone: palette.success },
    { icon: Mail24Regular, title: "Email", text: identity.supportEmail, href: `mailto:${identity.supportEmail}`, tone: palette.primary },
  ];
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
      {items.map(({ icon: Icon, title, text, href, tone }) => (
        <Box key={title} component="a" href={href} target="_blank" rel="noreferrer" className="th-lift" sx={{ flex: 1, display: "flex", alignItems: "center", gap: 2, p: 2.5, textDecoration: "none", borderRadius: radius[8], background: `linear-gradient(135deg, ${alpha(tone, 0.14)}, ${alpha(tone, 0.04)})`, border: `1px solid ${alpha(tone, 0.3)}` }}>
          <Box sx={{ width: 48, height: 48, borderRadius: radius[5], display: "grid", placeItems: "center", color: "#fff", backgroundColor: tone }}><Icon style={{ fontSize: 26 }} /></Box>
          <Box><Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, color: fg.primary }}>{title}</Typography><Typography sx={{ fontSize: 14, color: fg.secondary }}>{text}</Typography></Box>
        </Box>
      ))}
    </Stack>
  );
}
