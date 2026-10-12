// @ts-nocheck
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Copy24Regular } from "@fluentui/react-icons";
import SectionHeader from "../SectionHeader";
import { VOUCHERS } from "../data";

function VouchersSection({ bg, fg, border, main }) {
  const [copiedCode, setCopiedCode] = useState("");
  const copy = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 1500);
  };

  return (
    <Box>
      <SectionHeader
        title="Vouchers"
        subtitle="Codes and credits available on your account."
        fg={fg}
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
          gap: 1.2,
        }}
      >
        {VOUCHERS.map((v) => (
          <Box
            key={v.code}
            sx={{
              border: `1px dashed ${v.used ? border.primary : main.primary}`,
              borderRadius: radiusTokens.md,
              p: 1.6,
              opacity: v.used ? 0.55 : 1,
              backgroundColor: v.used ? "transparent" : `${main.primary}06`,
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 15,
                  fontWeight: 800,
                  color: fg.primary,
                  letterSpacing: "0.03em",
                }}
              >
                {v.code}
              </Typography>
              {!v.used && (
                <Copy24Regular
                  onClick={() => copy(v.code)}
                  style={{
                    fontSize: 16,
                    color: main.primary,
                    cursor: "pointer",
                  }}
                />
              )}
            </Stack>
            <Typography sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.5 }}>
              {v.desc}
            </Typography>
            <Typography sx={{ fontSize: 11, color: fg.tertiary, mt: 0.6 }}>
              {copiedCode === v.code ? "Copied!" : v.expiry}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default VouchersSection;
