import { Stack, Typography } from "@mui/material";
import { CheckmarkCircle48Filled } from "@fluentui/react-icons";
import { ActionButton } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";

export default function Done({ campaign, admin, onList, onPreview }) {
  const { fg } = useColor();
  const live = campaign.approval === "approved";
  return (
    <Stack alignItems="center" textAlign="center" gap={1.5} className="th-pop" sx={{ py: 8, maxWidth: 520, mx: "auto" }}>
      <CheckmarkCircle48Filled style={{ color: palette.success, fontSize: 64 }} />
      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 28, color: fg.primary }}>{live ? "Your campaign is live" : "Submitted for review"}</Typography>
      <Typography sx={{ color: fg.secondary, lineHeight: 1.6 }}>
        {live ? `“${campaign.name}” is running now. Shoppers will start seeing it straight away.` : `“${campaign.name}” is with our team. You will see it here the moment it is approved, usually within 24 hours. If it is rejected you get a full refund to your ad credits.`}
      </Typography>
      <Stack direction="row" gap={1.25} flexWrap="wrap" justifyContent="center" sx={{ mt: 1 }}>
        <ActionButton variant="outline" onClick={onPreview}>Preview on site</ActionButton>
        <ActionButton onClick={onList}>{admin ? "Back to campaigns" : "View my campaigns"}</ActionButton>
      </Stack>
    </Stack>
  );
}
