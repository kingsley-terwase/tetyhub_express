// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { CONTACT_INFO } from "../../data";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function ContactInfo({ bg, border, fg }) {
  return (
    <Stack data-aos="fade-left" gap={2} sx={{ flex: "1 1 260px" }}>
      {CONTACT_INFO.map((c) => {
        const Icon = c.icon;
        return (
          <Stack
            key={c.label}
            direction="row"
            alignItems="center"
            gap={1.5}
            sx={{
              p: 2.2,
              borderRadius: radiusTokens.md,
              border: `1px solid ${border.primary}`,
              backgroundColor: bg.secondary,
              transition: "transform 0.2s ease",
              "&:hover": { transform: "translateY(-3px)" },
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: `${c.color}1a`,
                flexShrink: 0,
              }}
            >
              <Icon style={{ fontSize: 20, color: c.color }} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 12,
                  color: fg.tertiary,
                }}
              >
                {c.label}
              </Typography>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 14,
                  fontWeight: 700,
                  color: fg.primary,
                }}
              >
                {c.value}
              </Typography>
            </Box>
          </Stack>
        );
      })}
    
      <Box
        sx={{ borderRadius: radiusTokens.md, overflow: "hidden", mt: 1 }}
      >
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=500&q=70"
          alt=""
          sx={{
            width: "100%",
            height: 160,
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>
    </Stack>
  );
}
