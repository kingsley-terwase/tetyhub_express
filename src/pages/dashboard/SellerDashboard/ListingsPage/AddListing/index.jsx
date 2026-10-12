// @ts-nocheck
import { PageHeader, PrimaryButton } from "../../SellerUi";
import { Box } from "@mui/material";
import { Add24Regular } from "@fluentui/react-icons";

export default function AddListing({ fg, listings, main, setEditing, setFormOpen }) {
  return (
    <PageHeader
      title="Listings"
      subtitle={`${listings.length} listings · products & services in one place`}
      fg={fg}
      action={
        <Box sx={{ width: { xs: "100%", sm: "auto" } }}>
          <PrimaryButton
            icon={Add24Regular}
            main={main}
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            Add listing
          </PrimaryButton>
        </Box>
      }
    />
  );
}
