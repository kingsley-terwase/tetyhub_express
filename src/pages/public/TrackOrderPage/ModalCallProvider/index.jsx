// @ts-nocheck
import Overlay from "../Overlay";
import { Stack, Box, Typography } from "@mui/material";
import { Call24Regular, Copy24Regular } from "@fluentui/react-icons";
import { typefaces, radiusTokens } from "@/lib/theme";
import { PROVIDER } from "../data";

export default function ModalCallProvider({ border, copied, copyNumber, fg, main, setShowCall, showCall }) {
  return (
    showCall && (
      <Overlay onClose={() => setShowCall(false)}>
        <Stack alignItems="center" textAlign="center" gap={1.2}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              backgroundColor: `${main.primary}14`,
              color: main.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Call24Regular style={{ fontSize: 26 }} />
          </Box>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 15.5,
              fontWeight: 800,
              color: fg.primary,
            }}
          >
            Call {PROVIDER.name}
          </Typography>
          <Typography sx={{ fontSize: 13, color: fg.secondary }}>
            {PROVIDER.phone}
          </Typography>
    
          <Stack direction="row" gap={1} sx={{ mt: 1.4, width: "100%" }}>
            <Box
              component="a"
              href={`tel:${PROVIDER.phone.replace(/\s/g, "")}`}
              sx={{
                flex: 1,
                textAlign: "center",
                backgroundColor: main.primary,
                color: "#fff",
                borderRadius: radiusTokens.sm ?? 8,
                py: 1.1,
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Call now
            </Box>
            <Box
              onClick={copyNumber}
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.6,
                border: `1px solid ${border.primary}`,
                color: fg.primary,
                borderRadius: radiusTokens.sm ?? 8,
                py: 1.1,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <Copy24Regular style={{ fontSize: 15 }} />
              {copied ? "Copied!" : "Copy number"}
            </Box>
          </Stack>
        </Stack>
      </Overlay>
    )
  );
}
