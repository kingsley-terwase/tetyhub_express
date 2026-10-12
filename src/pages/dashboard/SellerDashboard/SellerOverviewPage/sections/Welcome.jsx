import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { Add24Regular, ArrowRight24Regular, ShieldCheckmark24Filled } from "@fluentui/react-icons";
import { ActionButton, Pill } from "@/components/dashboard";
import { alpha } from "@/config/brand";
import { gradients, palette, radius, typefaces } from "@/lib/theme";
import { useAuthStore } from "@/store/auth";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export default function Welcome({ data }) {
  const navigate = useNavigate();
  // @ts-ignore
  const user = useAuthStore((s) => s.user);
  const first = user?.first_name || user?.name?.split(" ")?.[0] || "there";
  const verified = data?.verification?.status === "verified";

  return (
    <Box sx={{ position: "relative", overflow: "hidden", mb: 3, p: { xs: 3, md: 4 }, borderRadius: radius[10], background: gradients.brand, color: "#fff" }}>
      <Box aria-hidden sx={{ position: "absolute", right: -80, top: -120, width: 360, height: 360, borderRadius: "50%", background: `radial-gradient(circle, ${alpha(palette.accent, 0.4)} 0%, transparent 70%)` }} />
      <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} gap={3} sx={{ position: "relative" }}>
        <Box>
          <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.25 }}>
            <Pill tone={verified ? "success" : "warning"} dot sx={{ backgroundColor: "rgba(255,255,255,0.14)", color: "#fff" }}>
              {verified ? "Verified provider" : "Verification in progress"}
            </Pill>
            {verified && <ShieldCheckmark24Filled style={{ fontSize: 18, color: palette.accent }} />}
          </Stack>
          <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, fontSize: { xs: 26, md: 34 } }}>
            {greeting()}, {first}.
          </Typography>
          <Typography sx={{ mt: 1, fontSize: 15, color: "rgba(255,255,255,0.8)", maxWidth: 520, lineHeight: 1.6 }}>
            {data?.store?.name ? `${data.store.name} · ` : ""}here's what needs you today and how your money is moving.
          </Typography>
        </Box>
        <Stack direction="row" gap={1.25} flexWrap="wrap">
          <ActionButton variant="accent" icon={Add24Regular} onClick={() => navigate("/dashboard/seller/services")}>
            New service
          </ActionButton>
          <ActionButton
            variant="outline"
            icon={ArrowRight24Regular}
            onClick={() => navigate("/dashboard/seller/wallet")}
            sx={{ color: "#fff", border: "1px solid rgba(255,255,255,0.4)", "&:hover:not(:disabled)": { backgroundColor: "rgba(255,255,255,0.12)" } }}
          >
            Wallet & payouts
          </ActionButton>
        </Stack>
      </Stack>
    </Box>
  );
}
