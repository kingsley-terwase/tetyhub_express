import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";
import { TableRow, TableCell, Typography } from "@mui/material";

import { StatusChip } from "@/components/shared/index.js";
import { typeColors } from "../data";
import AiRowPart5 from "./AiRowPart5";
import AiRowPart4 from "./AiRowPart4";
import AiRowPart3 from "./AiRowPart3";
import AiRowPart2 from "./AiRowPart2";
import AiRowPart1 from "./AiRowPart1";

/**
 * @param {{
 *   row:      import("../../lib.jsx").AiAgent,
 *   selected: boolean,
 *   onSelect: () => void,
 *   onToggle: (id: string) => void,
 *   onDelete: (id: string) => void,
 * }} props
 */
function AiRow({ row, selected, onSelect, onToggle, onDelete }) {
  const { bg, fg, border, main } = useColor();
  const color = typeColors[row.type] ?? palette.primary;

  return (
    <TableRow
      selected={selected}
      onClick={onSelect}
      sx={{
        cursor: "pointer",
        transition: "background .15s",
        borderBottom: `1px solid ${border.primary}`,
        "&:hover": { backgroundColor: bg.secondary },
        "&.Mui-selected": { backgroundColor: bg.secondary },
      }}
    >
      <AiRowPart1 fg={fg} main={main} onSelect={onSelect} row={row} selected={selected} />
      <AiRowPart2 color={color} row={row} />

      <AiRowPart3 bg={bg} fg={fg} row={row} />

      <TableCell>
        <Typography variant="body2" sx={{ color: fg.secondary }}>
          {row.requests.toLocaleString()}
        </Typography>
      </TableCell>

      <AiRowPart4 bg={bg} main={main} row={row} />

      <TableCell>
        <Typography variant="body2" sx={{ color: fg.secondary }}>
          {row.lastRun}
        </Typography>
      </TableCell>
      <TableCell>
        <StatusChip
          // @ts-ignore
          status={row.status}
        />
      </TableCell>

      <AiRowPart5 fg={fg} main={main} onDelete={onDelete} onToggle={onToggle} row={row} />
    </TableRow>
  );
}

export default AiRow;
