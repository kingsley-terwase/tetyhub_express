import { Box, Stack, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { StoreMicrosoft24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, InfoList, Panel, PanelSkeleton } from "@/components/dashboard";
import { usePublicStore } from "@/Hooks/vendorAccount";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { palette, radius, typefaces } from "@/lib/theme";

const SOCIALS = [["website", "Website"], ["instagram", "Instagram"], ["facebook", "Facebook"], ["twitter", "Twitter / X"], ["linkedIn", "LinkedIn"], ["whatsapp", "WhatsApp"], ["snapchat", "Snapchat"]];
const href = (k, v) => (/^https?:/i.test(v) ? v : k === "whatsapp" ? `https://wa.me/${String(v).replace(/\D/g, "")}` : /\./.test(v) ? `https://${v}` : null);

function Offer({ item, to }) {
  const { fg, bg, border } = useColor();
  const navigate = useNavigate();
  return (
    <Box onClick={() => navigate(to)} sx={{ cursor: "pointer", borderRadius: radius[6], overflow: "hidden", border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary }}>
      <Box sx={{ aspectRatio: "4/3", backgroundColor: bg.secondary }}>{item.thumbnail && <Box component="img" src={item.thumbnail} alt={item.name} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}</Box>
      <Box sx={{ p: 1.5 }}><Typography noWrap sx={{ fontWeight: 700, fontSize: 14, color: fg.primary }}>{item.name}</Typography><Typography sx={{ fontWeight: 800, fontSize: 14 }}>{formatMoney(item.price ?? item.base_price)}</Typography></Box>
    </Box>
  );
}

/** Public seller page. GET /vendor/:id */
export default function StorePage() {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const { fg, bg } = useColor();
  const { data, loading, error } = usePublicStore(vendorId);
  const s = data?.settings ?? data?.vendor ?? data ?? {};
  const name = s.store_name ?? s.name ?? "Store";
  const products = data?.products ?? s.products ?? [];
  const services = data?.services ?? s.services ?? [];

  if (loading) return <Box sx={{ maxWidth: 1100, mx: "auto", p: 3 }}><PanelSkeleton height={360} /></Box>;
  if (error || !data) return <Box sx={{ maxWidth: 760, mx: "auto", p: 3 }}><Panel><EmptyState icon={StoreMicrosoft24Regular} title="We couldn't find that store" body={error ?? "It may have been removed."} action={<ActionButton onClick={() => navigate("/categories")}>Keep shopping</ActionButton>} /></Panel></Box>;

  const links = SOCIALS.map(([k, label]) => [k, label, s[k]]).filter(([k, , v]) => v && href(k, v));
  return (
    <Box sx={{ backgroundColor: bg.primary, minHeight: "70vh" }}>
      <Box sx={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryDark})`, color: "#fff", py: { xs: 4, md: 6 }, px: 2 }}>
        <Stack direction="row" gap={2.5} alignItems="center" sx={{ maxWidth: 1100, mx: "auto" }}>
          <Box sx={{ width: 72, height: 72, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800, backgroundColor: "rgba(255,255,255,.18)", flexShrink: 0 }}>{name.charAt(0).toUpperCase()}</Box>
          <Box><Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 26, md: 36 } }}>{name}</Typography>{s.city && <Typography sx={{ opacity: 0.85 }}>{[s.city, s.state].filter(Boolean).join(", ")}</Typography>}</Box>
        </Stack>
      </Box>
      <Box sx={{ maxWidth: 1100, mx: "auto", p: { xs: 2, md: 4 }, display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.7fr) minmax(0, 1fr)" }, alignItems: "start" }}>
        <Stack gap={2.5}>
          {s.description && <Panel title="About"><Typography sx={{ whiteSpace: "pre-line", color: fg.secondary, lineHeight: 1.75 }}>{s.description}</Typography></Panel>}
          {products.length > 0 && <Panel title="Products"><Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" } }}>{products.map((p) => <Offer key={p.id} item={p} to={`/products/${p.slug ?? p.id}`} />)}</Box></Panel>}
          {services.length > 0 && <Panel title="Services"><Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" } }}>{services.map((p) => <Offer key={p.id} item={p} to={`/service/${p.slug ?? p.id}`} />)}</Box></Panel>}
          {!s.description && !products.length && !services.length && <Panel><EmptyState icon={StoreMicrosoft24Regular} title="This store is getting set up" body="Check back soon for products and services." /></Panel>}
          {s.terms_and_conditions && <Panel title="Store terms"><Typography sx={{ whiteSpace: "pre-line", fontSize: 14, color: fg.secondary, lineHeight: 1.7 }}>{s.terms_and_conditions}</Typography></Panel>}
          {s.privacy_policy && <Panel title="Privacy policy"><Typography sx={{ whiteSpace: "pre-line", fontSize: 14, color: fg.secondary, lineHeight: 1.7 }}>{s.privacy_policy}</Typography></Panel>}
        </Stack>
        <Panel title="Contact">
          <InfoList columns={1} items={[{ label: "Email", value: s.email }, { label: "Phone", value: [s.phone_one, s.phone_two].filter(Boolean).join(" · ") }, { label: "Address", value: [s.address, s.city, s.state, s.postal_code].filter(Boolean).join(", ") }]} />
          {links.length > 0 && <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 2 }}>{links.map(([k, label, v]) => <ActionButton key={k} size="sm" variant="outline" onClick={() => window.open(href(k, v), "_blank", "noopener")}>{label}</ActionButton>)}</Stack>}
        </Panel>
      </Box>
    </Box>
  );
}
