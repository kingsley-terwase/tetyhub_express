// @ts-nocheck
import { PageHeader, GhostButton, PrimaryButton } from "../../SellerUi";
import { Stack, Box } from "@mui/material";
import { ArrowDown24Regular, Add24Regular } from "@fluentui/react-icons";

export default function Export({ border, customers, fg, main, setAddOpen }) {
  return (
    <PageHeader
      title="Customers"
      subtitle={`${customers.length} customers found`}
      fg={fg}
      action={
        <Stack
          direction="row"
          gap={1}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          <GhostButton fg={fg} border={border} main={main} onClick={() => {}}>
            <ArrowDown24Regular style={{ fontSize: 15, marginRight: 6 }} />
            Export
          </GhostButton>
          <Box sx={{ flexGrow: { xs: 1, sm: 0 } }}>
            <PrimaryButton
              icon={Add24Regular}
              main={main}
              onClick={() => setAddOpen(true)}
            >
              Add customer
            </PrimaryButton>
          </Box>
        </Stack>
      }
    />
  );
}
