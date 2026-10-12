import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import { Add24Regular } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Accordion list. items: [{ q, a }] */
export default function FaqList({ items }) {
  const { bg, fg, border } = useColor();
  return (
    <Box>
      {items.map((f) => (
        <Accordion key={f.q} disableGutters elevation={0} square sx={{ mb: 1.5, border: `1px solid ${border.primary}`, borderRadius: `${radius[6]} !important`, backgroundColor: bg.tertiary, "&::before": { display: "none" }, "&.Mui-expanded": { borderColor: palette.accent }, "& .MuiAccordionSummary-expandIconWrapper": { color: palette.accent, transition: "transform .3s" }, "& .Mui-expanded.MuiAccordionSummary-expandIconWrapper": { transform: "rotate(45deg)" } }}>
          <AccordionSummary expandIcon={<Add24Regular style={{ fontSize: 22 }} />} sx={{ px: 3, py: 0.5 }}>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 16, color: fg.primary }}>{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}><Typography sx={{ fontSize: 15, lineHeight: 1.7, color: fg.secondary }}>{f.a}</Typography></AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
