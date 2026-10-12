import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth.js";
import { getRoleKey, getRoleBasePath } from "@/lib/roles.js";
import { TableRow, TableCell, Checkbox } from "@mui/material";
import { CheckboxUncheckedRegular, CheckboxCheckedFilled } from "@fluentui/react-icons";

import { RiskBadge } from "../../RiskBadge";
import { StatusChip } from "@/components/shared/index.js";

import OrderRowPart4 from "./OrderRowPart4";
import OrderRowPart3 from "./OrderRowPart3";
import Item from "./Item";
import OrderRowPart2 from "./OrderRowPart2";
import OrderRowPart1 from "./OrderRowPart1";

/**
 * @param {{
 *   row:         import("../../lib").Order,
 *   avatarColor: string,
 *   selected:    boolean,
 *   onSelect:    () => void,
 *   onPrint:     (id: string) => void,
 * }} props
 */

function OrderRow({ row, avatarColor, selected, onSelect, onPrint }) {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const { permission } = useAuthStore.getState();
  // @ts-ignore
  const role = getRoleKey(permission);
  const isSeller = role === "seller";

  // @ts-ignore
  const base = getRoleBasePath(permission);

  /** @param {React.MouseEvent} e */
  const goToDetail = (e) => {
    e.stopPropagation();
    navigate(row.id);
  };

  return (
    <TableRow
      selected={selected}
      onClick={() => navigate(`${base}/orders/${row.id}`)}
      sx={{
        cursor: "pointer",
        transition: "background .15s",
        borderBottom: `1px solid ${border.primary}`,
        "&:hover": { backgroundColor: bg.secondary },
        "&.Mui-selected": { backgroundColor: bg.secondary },
      }}
    >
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

      <OrderRowPart1 bg={bg} fg={fg} row={row} />

      <OrderRowPart2 avatarColor={avatarColor} fg={fg} row={row} />

      <Item fg={fg} row={row} />

      <OrderRowPart3 row={row} />

      <TableCell>
        <RiskBadge risk={row.risk} />
      </TableCell>
      <TableCell>
        <StatusChip
          // @ts-ignore
          status={row.status}
        />
      </TableCell>

      <OrderRowPart4 base={base} fg={fg} goToDetail={goToDetail} isSeller={isSeller} navigate={navigate} onPrint={onPrint} row={row} />
    </TableRow>
  );
}

export default OrderRow;
