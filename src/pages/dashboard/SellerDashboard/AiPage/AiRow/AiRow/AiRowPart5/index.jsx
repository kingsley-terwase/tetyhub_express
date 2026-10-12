import { TableCell, Stack, IconButton } from "@mui/material";
import { PauseRegular, PlayRegular, DeleteRegular } from "@fluentui/react-icons";

export default function AiRowPart5({ fg, main, onDelete, onToggle, row }) {
  return (
    <TableCell onClick={(e) => e.stopPropagation()}>
      <Stack direction="row" gap={0.5}>
        <IconButton size="small" onClick={() => onToggle(row.id)}>
          {row.status === "running" ? (
            <PauseRegular fontSize={16} color={fg.secondary} />
          ) : (
            <PlayRegular fontSize={16} color={main.success} />
          )}
        </IconButton>
        <IconButton size="small" onClick={() => onDelete(row.id)}>
          <DeleteRegular fontSize={16} color={main.error} />
        </IconButton>
      </Stack>
    </TableCell>
  );
}
