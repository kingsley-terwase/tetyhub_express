import { TableCell, Checkbox, Typography } from "@mui/material";
import { CheckboxUncheckedRegular, CheckboxCheckedFilled } from "@fluentui/react-icons";

export default function AiRowPart1({ fg, main, onSelect, row, selected }) {
  return (
    <>
    <TableCell padding="checkbox">
            <Checkbox
              size="small"
              checked={selected}
              onChange={onSelect}
              onClick={(e) => e.stopPropagation()}
              icon={<CheckboxUncheckedRegular fontSize={18} color={fg.tertiary} />}
              checkedIcon={
                <CheckboxCheckedFilled fontSize={18} color={main.primary} />
              }
            />
          </TableCell>
    
          <TableCell>
            <Typography variant="body2" fontWeight={600} sx={{ color: fg.primary }}>
              {row.name}
            </Typography>
          </TableCell>
    </>
  );
}
