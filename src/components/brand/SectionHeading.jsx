import { Box, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius, typefaces } from "@/lib/theme";

/**
 * Eyebrow + title + subtitle block used by every landing section.
 * @param {{ eyebrow?: string, title: React.ReactNode, subtitle?: React.ReactNode, align?: "left" | "center", action?: React.ReactNode, inverse?: boolean, sx?: Record<string, any> }} props
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action,
  inverse = false,
  sx,
}) {
  const { fg, main } = useColor();
  const center = align === "center";
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", md: "flex-end" },
        flexDirection: { xs: "column", md: center ? "column" : "row" },
        justifyContent: "space-between",
        gap: 3,
        mb: { xs: 4, md: 6 },
        textAlign: center ? "center" : "left",
        ...sx,
      }}
    >
      <Box sx={{ maxWidth: 680, mx: center ? "auto" : 0 }}>
        {eyebrow && (
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 1.5,
              py: 0.6,
              mb: 2,
              borderRadius: radius.full,
              backgroundColor: inverse ? "rgba(255,255,255,0.12)" : `${main.primary}14`,
              color: inverse ? "#fff" : main.primary,
              fontFamily: typefaces.display,
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </Box>
        )}
        <Typography
          component="h2"
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            fontSize: { xs: 30, md: 42 },
            color: inverse ? "#fff" : fg.primary,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            sx={{
              mt: 2,
              fontSize: { xs: 15, md: 17 },
              lineHeight: 1.65,
              color: inverse ? "rgba(255,255,255,0.78)" : fg.secondary,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  );
}
