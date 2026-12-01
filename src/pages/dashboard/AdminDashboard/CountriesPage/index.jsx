import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Add24Regular, Globe24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, FieldInput, ImageField, PageHeader, Panel, SelectInput, SwitchField } from "@/components/dashboard";
import FormModal from "@/components/feature/FormModal";
import { useCreateCountry } from "@/Hooks/adminDesk";
import { useCurrencies } from "@/Hooks/currencies";
import { useColor } from "@/contexts/color";

const EMPTY = { name: "", code: "", currency_id: "", dial_code: "", flag: null, status: true };

/** Supported countries. POST /admin/countries/create (the API has no list/update endpoint yet). */
export default function CountriesPage() {
  const { fg } = useColor();
  const { run, busy } = useCreateCountry();
  const { currencies = [], fetchCurrencies } = useCurrencies();
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState([]);
  const [f, setF] = useState(EMPTY);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  const begin = () => { setF(EMPTY); setOpen(true); fetchCurrencies?.(); };
  const valid = f.name.trim() && /^[A-Za-z]{2}$/.test(f.code.trim()) && f.currency_id;

  const submit = async () => {
    const res = await run({ ...f, code: f.code.trim().toUpperCase(), name: f.name.trim(), status: Boolean(f.status) });
    if (res) { setAdded((l) => [res.result, ...l]); setOpen(false); }
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <PageHeader eyebrow="Marketplace" title="Countries" subtitle="Countries sellers can operate in and the currency each one uses." actions={<ActionButton icon={Add24Regular} onClick={begin}>Add country</ActionButton>} />
      <Panel title="Added this session" subtitle="The countries endpoint only supports creating — the full list isn't available from the API yet.">
        {!added.length ? <EmptyState icon={Globe24Regular} title="No countries added yet" body="Countries you add appear here until a list endpoint is available." action={<ActionButton onClick={begin}>Add country</ActionButton>} />
          : added.map((c) => <Typography key={c.id} sx={{ py: 1, fontSize: 14.5, color: fg.primary }}><b>{c.name}</b> · {c.code} · currency #{c.currency_id} · {c.status ? "Active" : "Inactive"}</Typography>)}
      </Panel>
      <FormModal open={open} onClose={() => setOpen(false)} onSubmit={submit} busy={busy} disabled={!valid} title="Add a country" submitLabel="Add country">
        <FieldInput label="Country name" value={f.name} onChange={set("name")} placeholder="Nigeria" />
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr 1fr" }}>
          <FieldInput label="ISO code" value={f.code} onChange={set("code")} placeholder="NG" helper="2 letters" inputProps={{ maxLength: 2 }} />
          <FieldInput label="Dial code" value={f.dial_code} onChange={set("dial_code")} placeholder="234" />
        </Box>
        <SelectInput label="Currency" value={f.currency_id} onChange={set("currency_id")} placeholder="Select a currency…" options={(currencies ?? []).map((c) => ({ value: c.id, label: `${c.name ?? c.code} (${c.code ?? c.symbol ?? ""})` }))} />
        <ImageField label="Flag (optional)" value={f.flag} onChange={set("flag")} size={64} />
        <SwitchField label="Active" hint="Inactive countries are hidden from sellers." checked={f.status} onChange={set("status")} />
      </FormModal>
    </Box>
  );
}
