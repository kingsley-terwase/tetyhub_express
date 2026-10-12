import { Box } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";

export default function TypingDots() {
  const { bg, fg } = useColor();
  return (
    <Box sx={{ display: "inline-flex", gap: 0.6, px: 1.75, py: 1.4, borderRadius: radius[6], backgroundColor: bg.secondary, width: "fit-content" }}>
      {[0, 1, 2].map((i) => (
        <Box key={i} sx={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: fg.tertiary, animation: "th-typing 1.1s infinite", animationDelay: `${i * 0.16}s` }} />
      ))}
    </Box>
  );
}
