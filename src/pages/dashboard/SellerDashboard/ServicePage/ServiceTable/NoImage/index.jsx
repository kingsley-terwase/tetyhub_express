// @ts-nocheck
import { TableBody } from "@mui/material";

import NoImageX from "./NoImageX";

export default function NoImage({ border, fg, onEdit, services }) {
  return (
    <TableBody>
        <NoImageX border={border} fg={fg} onEdit={onEdit} services={services} />
    </TableBody>
  );
}
