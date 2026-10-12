import { TableCell, Stack, IconButton } from "@mui/material";
import { EyeRegular, EditRegular, PrintRegular } from "@fluentui/react-icons";

export default function OrderRowPart4({ base, fg, goToDetail, isSeller, navigate, onPrint, row }) {
  return (
    <TableCell onClick={(e) => e.stopPropagation()}>
      <Stack direction="row" gap={0.5}>
        <IconButton size="small" onClick={goToDetail}>
          <EyeRegular fontSize={16} color={fg.secondary} />
        </IconButton>
        {isSeller && (
          <IconButton
            size="small"
            onClick={() => navigate(`${base}/edit-order`)}
          >
            <EditRegular fontSize={16} color={fg.secondary} />
          </IconButton>
        )}
        <IconButton size="small" onClick={() => onPrint(row.id)}>
          <PrintRegular fontSize={16} color={fg.secondary} />
        </IconButton>
      </Stack>
    </TableCell>
  );
}
