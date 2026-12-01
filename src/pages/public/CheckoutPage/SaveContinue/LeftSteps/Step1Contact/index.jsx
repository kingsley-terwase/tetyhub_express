// @ts-nocheck
import StepShell from "../../../StepShell";
import { Stack, Typography, Box } from "@mui/material";
import Field from "../../../Field";
import { Person24Regular, Mail24Regular, Call24Regular, Location24Regular } from "@fluentui/react-icons";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function Step1Contact({ addresses = [], pickAddress, border, contact, contactComplete, contactSaved, editingContact, fg, main, saveContact, setContact, setEditingContact }) {
  return (
    <StepShell
      number={1}
      title="Contact & delivery address"
      complete={contactSaved}
      editing={editingContact}
      onChangeClick={() => setEditingContact(true)}
      border={border}
      fg={fg}
      main={main}
    >
      {!editingContact && contactSaved ? (
        <Stack gap={0.3} sx={{ pl: { xs: 0, sm: 4.4 } }}>
          <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>
            {contact.firstname} {contact.lastname}
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            {contact.address}
            {contact.city ? `, ${contact.city}` : ""}
            {contact.state ? `, ${contact.state}` : ""}
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            {contact.phone_one}
            {contact.email ? ` · ${contact.email}` : ""}
          </Typography>
        </Stack>
      ) : (
        <Box>
          {addresses.length > 0 && (
            <Box sx={{ mb: 1.6 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary, mb: 0.6 }}>Use a saved address</Typography>
              <Stack direction="row" gap={0.8} flexWrap="wrap">
                {addresses.map((a) => (
                  <Box key={a.id} onClick={() => pickAddress(a)} sx={{ px: 1.4, py: 0.7, borderRadius: radiusTokens.full ?? 999, border: `1px solid ${border.primary}`, fontSize: 12.5, fontWeight: 600, color: fg.primary, cursor: "pointer", maxWidth: "100%", "&:hover": { borderColor: main.primary } }}>
                    {a.is_default ? "★ " : ""}{a.address}, {a.city}
                  </Box>
                ))}
              </Stack>
            </Box>
          )}
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ minWidth: 0 }}>
            <Field label="First name" value={contact.firstname} onChange={(v) => setContact({ ...contact, firstname: v })} placeholder="Ada" icon={Person24Regular} {...{ border, fg }} />
            <Field label="Last name" value={contact.lastname} onChange={(v) => setContact({ ...contact, lastname: v })} placeholder="Okafor" {...{ border, fg }} />
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
            <Field label="Email address" value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} placeholder="ada@email.com" icon={Mail24Regular} {...{ border, fg }} />
            <Field label="Phone number" value={contact.phone_one} onChange={(v) => setContact({ ...contact, phone_one: v })} placeholder="080X XXX XXXX" icon={Call24Regular} {...{ border, fg }} />
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
            <Field label="Alt. phone (optional)" value={contact.phone_two} onChange={(v) => setContact({ ...contact, phone_two: v })} placeholder="Optional" {...{ border, fg }} />
          </Stack>
          <Box sx={{ mt: 1.4 }}>
            <Field label="Address" value={contact.address} onChange={(v) => setContact({ ...contact, address: v })} placeholder="12 Admiralty Way, Lekki Phase 1" icon={Location24Regular} full {...{ border, fg }} />
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
            <Field label="City" value={contact.city} onChange={(v) => setContact({ ...contact, city: v })} placeholder="Karu" {...{ border, fg }} />
            <Field label="State" value={contact.state} onChange={(v) => setContact({ ...contact, state: v })} placeholder="Nasarawa" {...{ border, fg }} />
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
            <Field label="Country" value={contact.country} onChange={(v) => setContact({ ...contact, country: v })} placeholder="Nigeria" {...{ border, fg }} />
            <Field label="Zip / postal code" value={contact.zip_code} onChange={(v) => setContact({ ...contact, zip_code: v })} placeholder="970101" {...{ border, fg }} />
          </Stack>
          <Box
            onClick={saveContact}
            sx={{ display: { xs: "flex", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", width: { xs: "100%", sm: "auto" }, mt: 1.8, backgroundColor: contactComplete ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.sm ?? 8, px: 2.4, py: 1, minHeight: 44, fontSize: 13, fontWeight: 700, fontFamily: typefaces.primary, cursor: contactComplete ? "pointer" : "not-allowed" }}
          >
            Save & continue
          </Box>
        </Box>
      )}
    </StepShell>
  );
}
