import { Box, Stack, Typography } from "@mui/material";
import { Bookmark24Filled, Bookmark24Regular, Clock24Regular, ShieldCheckmark24Filled, Star24Filled } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useBookmarkActions, useBookmarks } from "@/Hooks/engagement";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Provider summary under the title. */
export default function ProviderBox({ service }) {
  const { bg, fg, border } = useColor();
  const navigate = useNavigate();
  const signedIn = useAuthStore((s) => s.isAuthenticated);
  const { data } = useBookmarks(1, 100);
  const { add, remove } = useBookmarkActions();
  const saved = (data?.rows ?? []).find((b) => String(b.service_id) === String(service.id));
  const toggle = () => {
    if (!signedIn) return navigate("/login", { state: { from: { pathname: window.location.pathname } } });
    return saved ? remove.run(saved.bookmark_id) : add.run(service.id);
  };
  const Icon = saved ? Bookmark24Filled : Bookmark24Regular;
  return (
    <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap" sx={{ p: 2, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Box sx={{ width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", fontFamily: typefaces.display, fontWeight: 900, fontSize: 22, color: "#fff", backgroundColor: palette.primary }}>{service.providerName[0]}</Box>
      <Box sx={{ flexGrow: 1 }}>
        <Stack direction="row" alignItems="center" gap={0.75}>
          <Typography onClick={service.vendorId ? () => navigate(`/store/${service.vendorId}`) : undefined} sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 17, color: fg.primary, cursor: service.vendorId ? "pointer" : "default", "&:hover": service.vendorId ? { textDecoration: "underline" } : undefined }}>{service.providerName}</Typography>
          {service.verified && <ShieldCheckmark24Filled style={{ fontSize: 18, color: palette.primary }} />}
        </Stack>
        <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{service.location} · {service.completedJobs}+ jobs completed</Typography>
      </Box>
      <Box component="button" type="button" onClick={toggle} disabled={add.busy || remove.busy} aria-label={saved ? "Remove bookmark" : "Save service"} sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1.75, py: 0.9, cursor: "pointer", borderRadius: 99, border: `1px solid ${border.primary}`, background: "none", fontWeight: 800, fontSize: 13.5, color: saved ? palette.primary : fg.primary }}><Icon style={{ fontSize: 18 }} />{saved ? "Saved" : "Save"}</Box>
      <Stack gap={0.5} sx={{ color: fg.secondary }}>
        <Stack direction="row" alignItems="center" gap={0.5}><Star24Filled style={{ fontSize: 16, color: palette.accent }} /><Typography sx={{ fontWeight: 800, fontSize: 14 }}>{service.rating.toFixed(1)} ({service.ratingCount})</Typography></Stack>
        <Stack direction="row" alignItems="center" gap={0.5}><Clock24Regular style={{ fontSize: 16 }} /><Typography sx={{ fontSize: 13 }}>{service.responseTime}</Typography></Stack>
      </Stack>
    </Stack>
  );
}
