import { Box, Stack, Typography } from "@mui/material";
import {
  Call24Regular,
  Chat24Regular,
  Location24Regular,
  Mail24Regular,
  ShieldCheckmark24Filled,
} from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { Container, Logo } from "@/components/brand";
import { alpha, identity, surfaces } from "@/config/brand";
import { rules } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";
import { FOOTER_COLUMNS } from "./data";

// The footer is a deliberate dark anchor in both modes: it uses the dark
// sidebar surface from brand.js, so it restyles with the rest of the app.
const BG = surfaces.dark.sidebar;
const MUTED = "rgba(255,255,255,0.64)";
const LINE = "rgba(255,255,255,0.09)";

function FooterLink({ href, children }) {
  const navigate = useNavigate();
  return (
    <Box
      component="a"
      href={href}
      onClick={(e) => {
        e.preventDefault();
        navigate(href);
        window.scrollTo({ top: 0 });
      }}
      sx={{
        color: MUTED,
        fontSize: 14,
        textDecoration: "none",
        cursor: "pointer",
        transition: "color .2s ease",
        "&:hover": { color: "#fff" },
      }}
    >
      {children}
    </Box>
  );
}

export default function Footer() {
  const contacts = [
    { icon: Chat24Regular, label: "WhatsApp support", href: `https://wa.me/${identity.whatsapp}` },
    { icon: Mail24Regular, label: identity.supportEmail, href: `mailto:${identity.supportEmail}` },
    { icon: Location24Regular, label: identity.country },
  ];

  return (
    <Box component="footer" sx={{ backgroundColor: BG, color: "#fff", mt: 0 }}>
      <Container sx={{ pt: { xs: 7, md: 10 }, pb: 4 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "1.5fr repeat(4, 1fr)" },
            gap: { xs: 5, md: 6 },
          }}
        >
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, maxWidth: 340 }}>
            <Logo inverse size={36} />
            <Typography sx={{ mt: 2.5, fontSize: 14.5, lineHeight: 1.7, color: MUTED }}>
              {identity.description}
            </Typography>
            <Stack gap={1.25} sx={{ mt: 3 }}>
              {contacts.map(({ icon: Icon, label, href }) => (
                <Stack key={label} direction="row" alignItems="center" gap={1.25}>
                  <Icon style={{ fontSize: 18, color: palette.accent }} />
                  {href ? (
                    <Box component="a" href={href} target="_blank" rel="noreferrer" sx={{ color: MUTED, fontSize: 14, textDecoration: "none", "&:hover": { color: "#fff" } }}>
                      {label}
                    </Box>
                  ) : (
                    <Typography sx={{ fontSize: 14, color: MUTED }}>{label}</Typography>
                  )}
                </Stack>
              ))}
              <Stack direction="row" alignItems="center" gap={1.25}>
                <Call24Regular style={{ fontSize: 18, color: palette.accent }} />
                <Typography sx={{ fontSize: 14, color: MUTED }}>{identity.supportHours}</Typography>
              </Stack>
            </Stack>
          </Box>

          {FOOTER_COLUMNS.map((col) => (
            <Box key={col.title}>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 14, letterSpacing: "0.04em", mb: 2.25 }}>
                {col.title}
              </Typography>
              <Stack gap={1.5}>
                {col.links.map((l) => (
                  <FooterLink key={l.label} href={l.href}>{l.label}</FooterLink>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            p: 2.5,
            borderRadius: radius[6],
            backgroundColor: alpha(palette.accent, 0.1),
            border: `1px solid ${alpha(palette.accent, 0.3)}`,
          }}
        >
          <Stack direction="row" gap={1.5} alignItems="flex-start">
            <ShieldCheckmark24Filled style={{ fontSize: 22, color: palette.accent, flexShrink: 0 }} />
            <Typography sx={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.85)" }}>
              <strong>Stay protected:</strong> always pay and chat inside {identity.name}. Payments are held in
              escrow, released {rules.escrowAutoReleaseHours.min}–{rules.escrowAutoReleaseHours.max} hours after the job, and disputes are only handled for bookings made on the platform.
            </Typography>
          </Stack>
        </Box>

        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ md: "center" }}
          gap={2}
          sx={{ mt: 4, pt: 3, borderTop: `1px solid ${LINE}` }}
        >
          <Typography sx={{ fontSize: 13, color: MUTED }}>
            © {new Date().getFullYear()} {identity.name}. All rights reserved. Payments by Paystack.
          </Typography>
          <Stack direction="row" gap={2.5} flexWrap="wrap">
            {Object.entries(identity.social).map(([name, url]) => (
              <Box key={name} component="a" href={url} target="_blank" rel="noreferrer" sx={{ color: MUTED, fontSize: 13, textTransform: "capitalize", textDecoration: "none", "&:hover": { color: "#fff" } }}>
                {name === "x" ? "X" : name}
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
