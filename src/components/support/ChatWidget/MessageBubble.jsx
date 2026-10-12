import { Box } from "@mui/material";
import { Chat24Regular } from "@fluentui/react-icons";
import { identity, alpha } from "@/config/brand";
import { palette, radius } from "@/lib/theme";
import { useColor } from "@/contexts/color";

/** @param {{ message: { from: "bot" | "me", text: string, whatsapp?: boolean } }} props */
export default function MessageBubble({ message }) {
  const { bg, fg } = useColor();
  const mine = message.from === "me";
  return (
    <Box className="th-slide-up" sx={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start" }}>
      <Box
        sx={{
          maxWidth: "84%",
          px: 1.75,
          py: 1.1,
          fontSize: 14,
          lineHeight: 1.5,
          borderRadius: radius[6],
          borderBottomRightRadius: mine ? radius[1] : radius[6],
          borderBottomLeftRadius: mine ? radius[6] : radius[1],
          color: mine ? "#fff" : fg.primary,
          backgroundColor: mine ? palette.primary : bg.secondary,
        }}
      >
        {message.text}
        {message.whatsapp && (
          <Box
            component="a"
            href={`https://wa.me/${identity.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            sx={{
              mt: 1.25, display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.5, py: 0.6,
              borderRadius: radius.full, fontWeight: 700, fontSize: 13, textDecoration: "none",
              color: "#fff", backgroundColor: palette.success,
              "&:hover": { backgroundColor: alpha(palette.success, 0.85) },
            }}
          >
            <Chat24Regular style={{ fontSize: 16 }} /> Chat on WhatsApp
          </Box>
        )}
      </Box>
    </Box>
  );
}
