// @ts-nocheck
import ConfirmDialog from "../../Modal/ConfirmDialog";

export default function ListingsPagePart3({ bg, border, deleting, fg, main, setDeleting, setListings }) {
  return (
    <ConfirmDialog
      open={Boolean(deleting)}
      onClose={() => setDeleting(null)}
      onConfirm={() =>
        setListings((ls) => ls.filter((l) => l.id !== deleting.id))
      }
      title="Delete this listing?"
      message={`"${deleting?.title}" will be removed and no longer visible to buyers. This can't be undone.`}
      confirmLabel="Delete listing"
      danger
      fg={fg}
      bg={bg}
      border={border}
      main={main}
    />
  );
}
