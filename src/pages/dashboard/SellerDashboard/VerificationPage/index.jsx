import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ActionButton, FieldInput, LiveCapture, PageHeader, Panel, Pill, SelectInput } from "@/components/dashboard";
import { useKycSubmit } from "@/Hooks/vendorAccount";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";

/* The API accepts submissions but exposes no "KYC status" endpoint, so we remember
   what this browser submitted and show it as "Under review". */
const ID_TYPES = [{ value: "NIN", label: "National ID (NIN)" }, { value: "DL", label: "Driver's licence" }, { value: "PP", label: "International passport" }, { value: "VC", label: "Voter's card" }];
const DOC_TYPES = [{ value: "UB", label: "Utility bill" }, { value: "BS", label: "Bank statement" }, { value: "TA", label: "Tenancy agreement" }, { value: "PP", label: "International passport" }];
const COUNTRIES = [{ value: "NG", label: "Nigeria" }, { value: "GH", label: "Ghana" }, { value: "KE", label: "Kenya" }, { value: "ZA", label: "South Africa" }];

const useSubmitted = (key) => {
  const read = () => { try { return localStorage.getItem(key) === "1"; } catch { return false; } };
  const [done, setDone] = useState(read);
  return [done, () => { try { localStorage.setItem(key, "1"); } catch { /* storage unavailable */ } setDone(true); }, () => { try { localStorage.removeItem(key); } catch { /* storage unavailable */ } setDone(false); }];
};

function Status({ done }) {
  return done ? <Pill tone="warning" dot>Under review</Pill> : <Pill tone="neutral">Not submitted</Pill>;
}

/** Seller verification. POST /vendor/kyc/identity · POST /vendor/kyc/address */
export default function VerificationPage() {
  const { fg } = useColor();
  const uid = useAuthStore((s) => s.user?.id);
  const { identity, address } = useKycSubmit();
  const [idDone, markId, resetId] = useSubmitted(`kyc:${uid}:identity`);
  const [adDone, markAd, resetAd] = useSubmitted(`kyc:${uid}:address`);
  const [id, setId] = useState({ id_type: "NIN", id_number: "", country: "NG", selfie_image: null, id_document: null });
  const [ad, setAd] = useState({ doc_type: "UB", doc_image: null });

  const sendId = async (e) => { e.preventDefault(); if (await identity.run(id)) markId(); };
  const sendAd = async (e) => { e.preventDefault(); if (await address.run(ad)) markAd(); };
  const idOk = id.id_number.trim().length >= 6 && id.selfie_image && id.id_document;

  return (
    <Box sx={{ maxWidth: 820, mx: "auto" }}>
      <PageHeader eyebrow="Account" title="Verification" subtitle="Verified sellers earn buyers' trust and unlock payouts. A person reviews every submission." />
      <Stack gap={2.5}>
        <Panel title="1 · Identity" subtitle="Government ID plus a live selfie, both taken with your camera." action={<Status done={idDone} />}>
          {idDone ? (
            <Stack gap={1.5} alignItems="flex-start"><Typography sx={{ fontSize: 14.5, color: fg.secondary }}>Thanks — we're checking your details. You'll get a notification when it's approved.</Typography><ActionButton variant="ghost" size="sm" onClick={resetId}>Submit again</ActionButton></Stack>
          ) : (
            <Stack gap={2} component="form" onSubmit={sendId}>
              <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" } }}>
                <SelectInput label="ID type" value={id.id_type} onChange={(v) => setId({ ...id, id_type: v })} options={ID_TYPES} />
                <FieldInput label="ID number" value={id.id_number} onChange={(v) => setId({ ...id, id_number: v })} />
                <SelectInput label="Issuing country" value={id.country} onChange={(v) => setId({ ...id, country: v })} options={COUNTRIES} />
              </Box>
              <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
                <LiveCapture kind="document" label="Photo of your ID" value={id.id_document} onChange={(v) => setId({ ...id, id_document: v })} title="Photograph your ID" helper="Front of the card, all corners visible. Taken live." />
                <LiveCapture kind="selfie" label="Selfie" value={id.selfie_image} onChange={(v) => setId({ ...id, selfie_image: v })} helper="Face the camera in good light. Taken live." />
              </Box>
              <Stack direction="row" justifyContent="flex-end"><ActionButton type="submit" disabled={!idOk || identity.busy}>{identity.busy ? "Submitting…" : "Submit identity"}</ActionButton></Stack>
            </Stack>
          )}
        </Panel>
        <Panel title="2 · Proof of address" subtitle="A document from the last 3 months showing your name and address. Photograph it with your camera." action={<Status done={adDone} />}>
          {adDone ? (
            <Stack gap={1.5} alignItems="flex-start"><Typography sx={{ fontSize: 14.5, color: fg.secondary }}>Your document is with our team for review.</Typography><ActionButton variant="ghost" size="sm" onClick={resetAd}>Submit again</ActionButton></Stack>
          ) : (
            <Stack gap={2} component="form" onSubmit={sendAd}>
              <SelectInput label="Document type" value={ad.doc_type} onChange={(v) => setAd({ ...ad, doc_type: v })} options={DOC_TYPES} />
              <LiveCapture kind="document" label="Photo of the document" value={ad.doc_image} onChange={(v) => setAd({ ...ad, doc_image: v })} title="Photograph your document" helper="Name and address clearly visible. Taken live." />
              <Stack direction="row" justifyContent="flex-end"><ActionButton type="submit" disabled={!ad.doc_image || address.busy}>{address.busy ? "Submitting…" : "Submit address proof"}</ActionButton></Stack>
            </Stack>
          )}
        </Panel>
      </Stack>
    </Box>
  );
}
