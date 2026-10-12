import { Collapse, Divider, Stack, Typography, Box } from "@mui/material";
import { SectionHeader } from "../lib";
import InfoRow from "../../InfoRow";
import { palette } from "@/lib/theme";
import { LocationRegular, ShieldRegular } from "@fluentui/react-icons";

export default function ViewOnMap({ border, c, expanded }) {
  return (
    <Collapse in={expanded}>
      <Divider sx={{ borderColor: border.primary, my: 1.5 }} />
    
      {SectionHeader(
        // @ts-ignore
        "Delivery Details",
      )}
      <Stack gap={0.5} mb={1.5}>
        <InfoRow label="Speedy" value={c.delivery.method} />
        <InfoRow label="Office" value={c.delivery.office} />
        <InfoRow label="Address" value={c.delivery.address} />
        <InfoRow
          label="Tracking No"
          value={
            <Typography
              variant="body2"
              sx={{
                color: "primary.main",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {c.delivery.tracking}
            </Typography>
          }
        />
      </Stack>
    
      <Divider sx={{ borderColor: border.primary, mb: 1.5 }} />
      {SectionHeader(
        // @ts-ignore
        "Shipping Info",
      )}
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          cursor: "pointer",
          mb: 1.5,
          "&:hover": { opacity: 0.8 },
        }}
      >
        <Box
          sx={{
            width: 24,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "8px",
            bgcolor: palette.info,
            boxShadow: "0 2px 4px rgba(59, 130, 246, 0.3)",
          }}
        >
          <LocationRegular fontSize={14} style={{ color: "#fff" }} />
        </Box>
    
        <Typography
          variant="caption"
          fontWeight={700}
          sx={{
            color: "primary.main",
            textDecoration: "none",
            letterSpacing: "0.02em",
          }}
        >
          VIEW ON MAP
        </Typography>
      </Stack>
    
      <Divider sx={{ borderColor: border.primary, mb: 1.5 }} />
      {SectionHeader(
        // @ts-ignore
        "Payment Info",
      )}
      <Stack gap={0.5}>
        <InfoRow
          label="Payment Method"
          value={
            <Stack direction="row" alignItems="center" gap={0.5}>
              <ShieldRegular fontSize={12} />
              {c.payment.method}
            </Stack>
          }
        />
        <InfoRow
          label="Transaction No."
          value={
            <Typography
              variant="body2"
              sx={{
                color: "primary.main",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {c.payment.transaction}
            </Typography>
          }
        />
      </Stack>
    </Collapse>
  );
}
