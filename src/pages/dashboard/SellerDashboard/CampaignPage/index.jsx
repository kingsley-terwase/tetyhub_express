

import { useCampaignPage } from "./useCampaignPage";
import CampaignPagePart1 from "./CampaignPagePart1";
import Campaigns from "./Campaigns";

export default function CampaignPage() {
  const { bg, border, createOpen, deleteItem, deleteLoading, deleteOpen, editOpen, fg, filter, filtered, handleConfirmDelete, handleCreate, handleEdit, inputSx, main, pg, search, selected, setCreateOpen, setDeleteItem, setDeleteOpen, setEditOpen, setFilter, setSearch, toggleOne } = useCampaignPage();

  return (
    <>
      <Campaigns bg={bg} border={border} fg={fg} filter={filter} filtered={filtered} inputSx={inputSx} main={main} pg={pg} search={search} selected={selected} setCreateOpen={setCreateOpen} setDeleteItem={setDeleteItem} setDeleteOpen={setDeleteOpen} setEditOpen={setEditOpen} setFilter={setFilter} setSearch={setSearch} toggleOne={toggleOne} />

      <CampaignPagePart1 createOpen={createOpen} deleteItem={deleteItem} deleteLoading={deleteLoading} deleteOpen={deleteOpen} editOpen={editOpen} handleConfirmDelete={handleConfirmDelete} handleCreate={handleCreate} handleEdit={handleEdit} setCreateOpen={setCreateOpen} setDeleteOpen={setDeleteOpen} setEditOpen={setEditOpen} />
    </>
  );
}
