import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Add24Regular, Location24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { ConfirmDeleteModal } from "@/components/feature";
import { useAddressActions, useAddresses } from "@/Hooks/account";
import { useColor } from "@/contexts/color";
import { fullName } from "@/lib/format";
import AddressFormModal from "./AddressFormModal";

/** Saved delivery addresses. GET /addresses · DELETE /address/delete/:id */
export default function AddressBook({ withHeader = false }) {
  const { fg, border } = useColor();
  const { data, loading, error, refetch } = useAddresses();
  const { remove } = useAddressActions();
  const [editing, setEditing] = useState(undefined); // undefined = closed · null = new · object = edit
  const [deleting, setDeleting] = useState(null);

  const addBtn = <ActionButton icon={Add24Regular} onClick={() => setEditing(null)}>Add address</ActionButton>;
  const list = data ?? [];

  const confirmDelete = async () => { if (await remove.run(deleting.id)) setDeleting(null); };

  return (
    <Box>
      {withHeader && <PageHeader eyebrow="My account" title="Address book" subtitle="Saved places we can deliver to." actions={addBtn} />}
      <Panel title={withHeader ? undefined : "Address book"} subtitle={withHeader ? undefined : "Saved places we can deliver to."} action={withHeader ? undefined : addBtn}>
        {loading ? <PanelSkeleton height={160} /> : error ? <EmptyState icon={Location24Regular} title="Couldn't load your addresses" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
          : !list.length ? <EmptyState icon={Location24Regular} title="No saved addresses" body="Add one now to check out faster next time." action={addBtn} />
          : (
            <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
              {list.map((a) => (
                <Box key={a.id} sx={{ p: 2, borderRadius: 2, border: `1px solid ${a.is_default ? "currentColor" : border.primary}`, borderColor: a.is_default ? undefined : border.primary }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1}>
                    <Box sx={{ minWidth: 0 }}>
                      <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Typography sx={{ fontWeight: 700 }}>{fullName(a)}</Typography>{a.is_default && <Pill tone="primary">Default</Pill>}</Stack>
                      <Typography sx={{ mt: 0.5, fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>{a.address}<br />{[a.city, a.state, a.zip_code].filter(Boolean).join(", ")}<br />{a.country}<br />{a.phone_one}</Typography>
                    </Box>
                    <Stack direction="row" gap={0.5} flexShrink={0}>
                      <ActionButton size="sm" variant="ghost" onClick={() => setEditing(a)}>Edit</ActionButton>
                      <ActionButton size="sm" variant="danger" onClick={() => setDeleting(a)}>Delete</ActionButton>
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Box>
          )}
      </Panel>
      <AddressFormModal open={editing !== undefined} address={editing} onClose={() => setEditing(undefined)} />
      <ConfirmDeleteModal open={Boolean(deleting)} onClose={() => setDeleting(null)} onConfirm={confirmDelete} loading={remove.busy} title="Delete address" itemName={deleting ? `${deleting.address}, ${deleting.city}` : ""} description="This address will be removed from your address book." />
    </Box>
  );
}
