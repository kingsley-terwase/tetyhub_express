import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Container } from "@/components/brand";
import { PillTabs } from "@/components/dashboard";
import { PageHero } from "@/components/marketing";
import { useSupportTickets } from "@/Hooks/supportTickets";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import ContactOptions from "./ContactOptions";
import NewTicketForm from "./NewTicketForm";
import TicketList from "./TicketList";
import TicketThread from "./TicketThread";
import TopicCards from "./TopicCards";

/** /support — help topics, real support tickets (GET/POST /support-tickets) and direct contact. */
export default function SupportPage() {
  const navigate = useNavigate();
  const { bg, fg } = useColor();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { tickets, loading, create } = useSupportTickets(isAuthenticated);
  const [tab, setTab] = useState("help");
  const [category, setCategory] = useState("order");
  const [open, setOpen] = useState(null);

  const needLogin = (
    <Stack alignItems="center" sx={{ py: 8, textAlign: "center" }}>
      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 20, color: fg.primary }}>Log in to contact support</Typography>
      <Typography sx={{ mt: 0.5, color: fg.secondary }}>So we can see your orders and bookings and reply faster.</Typography>
      <Box component="button" type="button" onClick={() => navigate("/login")} sx={{ mt: 2, px: 3.5, py: 1.2, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>Log in</Box>
    </Stack>
  );

  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <PageHero eyebrow="Support centre" title="We're here to" accent="help." subtitle="Find answers fast, or talk to a real person. Most tickets get a reply the same day." />
      <Container sx={{ maxWidth: 1200, pt: 5 }}>
        <Stack gap={5}>
          <TopicCards onTicket={(c) => { setCategory(c); setTab("new"); setOpen(null); window.scrollTo({ top: 380, behavior: "smooth" }); }} />
          <Box>
            <Box sx={{ mb: 3 }}><PillTabs tabs={[{ id: "help", label: "Contact us" }, { id: "tickets", label: `My tickets${tickets.length ? ` (${tickets.length})` : ""}` }, { id: "new", label: "New ticket" }]} value={tab} onChange={(t) => { setTab(t); setOpen(null); }} /></Box>
            <Box key={`${tab}-${open?.id}`} className="th-slide-up">
              {tab === "help" && <ContactOptions />}
              {tab !== "help" && !isAuthenticated && needLogin}
              {tab === "tickets" && isAuthenticated && (open ? <TicketThread ticket={open} onBack={() => setOpen(null)} /> : <TicketList tickets={tickets} loading={loading} onOpen={setOpen} onNew={() => setTab("new")} />)}
              {tab === "new" && isAuthenticated && <NewTicketForm key={category} initialCategory={category} onCreate={async (f) => { const r = await create(f); if (r) setTab("tickets"); return r; }} />}
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
