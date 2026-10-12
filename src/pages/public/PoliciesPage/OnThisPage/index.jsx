// @ts-nocheck
import { Box, Stack, Typography, Button } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { DocumentText24Filled, Print24Regular } from "@fluentui/react-icons";

export default function OnThisPage({ active, bg, border, doc, fg, main, scrollTo }) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: spacingTokens.xl,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: 10,
      }}
    >
      {/* sticky sidebar TOC */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: 240,
          flexShrink: 0,
        }}
      >
        <Box sx={{ position: "sticky", top: 100 }}>
          <Stack direction="row" alignItems="center" gap={0.8} sx={{ mb: 2 }}>
            <DocumentText24Filled
              style={{ fontSize: 16, color: main.primary }}
            />
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.05em",
                color: fg.tertiary,
              }}
            >
              ON THIS PAGE
            </Typography>
          </Stack>
          <Stack gap={0.3}>
            {doc.sections.map((s) => (
              <Box
                key={s.id}
                onClick={() => scrollTo(s.id)}
                sx={{
                  px: 1.4,
                  py: 0.7,
                  borderRadius: radiusTokens.sm,
                  cursor: "pointer",
                  fontFamily: typefaces.primary,
                  fontSize: 13,
                  fontWeight: active === s.id ? 700 : 500,
                  color: active === s.id ? main.primary : fg.secondary,
                  backgroundColor:
                    active === s.id ? `${main.primary}12` : "transparent",
                  borderLeft: `2px solid ${active === s.id ? main.primary : "transparent"}`,
                  transition: "all 0.2s ease",
                  "&:hover": { backgroundColor: bg.secondary },
                }}
              >
                {s.title}
              </Box>
            ))}
          </Stack>
          <Button
            onClick={() => window.print()}
            startIcon={<Print24Regular style={{ fontSize: 15 }} />}
            sx={{
              mt: 3,
              textTransform: "none",
              fontFamily: typefaces.primary,
              fontWeight: 600,
              fontSize: 12.5,
              color: fg.secondary,
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.sm,
            }}
          >
            Print this page
          </Button>
        </Box>
      </Box>
    
      {/* content */}
      <Box sx={{ flex: 1, minWidth: 0, maxWidth: 720 }}>
        {doc.sections.map((s) => (
          <Box
            key={s.id}
            id={s.id}
            sx={{
              mb: 4,
              pb: 4,
              borderBottom: `1px solid ${border.primary}`,
              "&:last-of-type": { borderBottom: "none" },
            }}
          >
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 19,
                fontWeight: 700,
                color: fg.primary,
                mb: 1.2,
              }}
            >
              {s.title}
            </Typography>
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 14.5,
                color: fg.secondary,
                lineHeight: 1.8,
              }}
            >
              {s.body}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
