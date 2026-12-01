import { TableCell, TableRow } from "@mui/material";
import Bone from "./Bone";

const WIDTHS = ["60%", "80%", "45%", "70%", "55%", "35%"];

/** <tr> placeholders — drop inside any <TableBody>. */
export default function TableRowsSkeleton({ rows = 6, cols = 5 }) {
  return Array.from({ length: rows }).map((_, r) => (
    <TableRow key={r}>
      {Array.from({ length: cols }).map((__, c) => (
        <TableCell key={c}><Bone h={14} w={WIDTHS[(r + c) % WIDTHS.length]} /></TableCell>
      ))}
    </TableRow>
  ));
}
