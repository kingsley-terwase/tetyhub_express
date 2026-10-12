import CreateCampaignModal from "../Modal/CreateCampaignModal";
import EditCampaignModal from "../Modal/EditCampaignModal";
import ConfirmDeleteModal from "@/components/feature/ConfirmDeleteModal";

export default function CampaignPagePart1({ createOpen, deleteItem, deleteLoading, deleteOpen, editOpen, handleConfirmDelete, handleCreate, handleEdit, setCreateOpen, setDeleteOpen, setEditOpen }) {
  return (
    <>
    <CreateCampaignModal
            open={createOpen}
            onClose={() => setCreateOpen(false)}
            onSubmit={handleCreate}
          />
          <EditCampaignModal
            open={editOpen}
            onClose={() => setEditOpen(false)}
            onSubmit={handleEdit}
          />
          <ConfirmDeleteModal
            open={deleteOpen}
            onClose={() => setDeleteOpen(false)}
            onConfirm={handleConfirmDelete}
            itemName={deleteItem?.name || "this product"}
            loading={deleteLoading}
          />
    </>
  );
}
