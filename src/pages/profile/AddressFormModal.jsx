import { useState } from "react";
import { Box } from "@mui/material";
import { FieldInput, SwitchField } from "@/components/dashboard";
import FormModal from "@/components/feature/FormModal";
import { useAddressActions } from "@/Hooks/account";

const EMPTY = { firstname: "", lastname: "", phone_one: "", phone_two: "", address: "", city: "", state: "", country: "Nigeria", zip_code: "", is_default: false };
const REQUIRED = ["firstname", "lastname", "phone_one", "address", "city", "state", "country"];

/** Add or edit a delivery address. POST /address/create · PATCH /address/update/:id */
export default function AddressFormModal(props) {
  return props.open ? <AddressBody {...props} /> : null;
}

function AddressBody({ open, onClose, address, onSaved }) {
  const { create, update } = useAddressActions();
  const [f, setF] = useState(() => (address ? { ...EMPTY, ...Object.fromEntries(Object.keys(EMPTY).map((k) => [k, address[k] ?? EMPTY[k]])) } : EMPTY));
  const editing = Boolean(address?.id);
  const busy = create.busy || update.busy;
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  const submit = async () => {
    const body = { ...f, is_default: Boolean(f.is_default) };
    const res = editing ? await update.run({ id: address.id, body }) : await create.run(body);
    if (res) { onSaved?.(res.result); onClose(); }
  };

  return (
    <FormModal open={open} onClose={onClose} onSubmit={submit} busy={busy} disabled={REQUIRED.some((k) => !String(f[k]).trim())} title={editing ? "Edit address" : "Add a new address"} caption="Used for delivery and shipping quotes at checkout." submitLabel={editing ? "Save changes" : "Add address"} size="lg">
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
        <FieldInput label="First name" value={f.firstname} onChange={set("firstname")} />
        <FieldInput label="Last name" value={f.lastname} onChange={set("lastname")} />
        <FieldInput label="Phone number" type="tel" value={f.phone_one} onChange={set("phone_one")} placeholder="+234…" />
        <FieldInput label="Alternative phone (optional)" type="tel" value={f.phone_two} onChange={set("phone_two")} />
      </Box>
      <FieldInput label="Street address" value={f.address} onChange={set("address")} placeholder="House number, street, landmark" />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" } }}>
        <FieldInput label="City" value={f.city} onChange={set("city")} />
        <FieldInput label="State" value={f.state} onChange={set("state")} />
        <FieldInput label="Country" value={f.country} onChange={set("country")} />
        <FieldInput label="Postal code" value={f.zip_code} onChange={set("zip_code")} />
      </Box>
      <SwitchField label="Make this my default address" hint="We'll pre-fill it at checkout." checked={f.is_default} onChange={set("is_default")} />
    </FormModal>
  );
}
