// @ts-nocheck

import { Box } from "@mui/material";

import ListingFormModal from "../Modal/ListingFormModal";

import { useListingsPage } from "./useListingsPage";
import ListingsPagePart3 from "./ListingsPagePart3";
import ListingsPagePart2 from "./ListingsPagePart2";
import ListingsPagePart1 from "./ListingsPagePart1";
import AddListing from "./AddListing";

export default function ListingsPage() {
  const { bg, border, deleting, editing, fg, filter, filtered, formOpen, listings, main, saveListing, search, setDeleting, setEditing, setFilter, setFormOpen, setListings, setSearch, tabs } = useListingsPage();

  return (
    <Box>
      <AddListing fg={fg} listings={listings} main={main} setEditing={setEditing} setFormOpen={setFormOpen} />

      <ListingsPagePart1 border={border} fg={fg} filter={filter} main={main} search={search} setFilter={setFilter} setSearch={setSearch} tabs={tabs} />

      <ListingsPagePart2 border={border} fg={fg} filtered={filtered} setDeleting={setDeleting} setEditing={setEditing} setFormOpen={setFormOpen} />

      <ListingFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        initial={editing}
        onSave={saveListing}
        fg={fg}
        bg={bg}
        border={border}
        main={main}
      />
      <ListingsPagePart3 bg={bg} border={border} deleting={deleting} fg={fg} main={main} setDeleting={setDeleting} setListings={setListings} />
    </Box>
  );
}
