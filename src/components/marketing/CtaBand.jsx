import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { Container } from "@/components/brand";
import { gradients, palette, radius, typefaces } from "@/lib/theme";

/** Closing call-to-action band. actions: [{ label, to, primary? }] */
export default function CtaBand({ title, text, actions }) {
  const navigate = useNavigate();
  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Box className="th-gradient-animate" sx={{ textAlign: "center", px: { xs: 3, md: 8 }, py: { xs: 6, md: 9 }, borderRadius: radius[10], color: "#0B1B33", background: gradients.accent }}>
        <Typography component="h2" sx={{ fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, fontSize: { xs: 30, md: 48 } }}>{title}</Typography>
        {text && <Typography sx={{ mt: 2, mx: "auto", maxWidth: 560, fontSize: { xs: 15.5, md: 18 }, lineHeight: 1.6 }}>{text}</Typography>}
        <Stack direction="row" gap={1.5} justifyContent="center" flexWrap="wrap" sx={{ mt: 4 }}>
          {actions.map((a) => (
            <Box key={a.label} component="button" type="button" onClick={() => navigate(a.to)} sx={{ px: 3.5, py: 1.5, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 15, color: a.primary ? "#fff" : "#0B1B33", backgroundColor: a.primary ? palette.primary : "transparent", border: `2px solid ${a.primary ? palette.primary : "#0B1B33"}`, transition: "transform .2s", "&:hover": { transform: "translateY(-3px) scale(1.03)" } }}>{a.label}</Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
