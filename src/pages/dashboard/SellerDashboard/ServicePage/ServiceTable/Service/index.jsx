// @ts-nocheck
import { TableHead, TableRow, TableCell } from "@mui/material";

export default function Service({ border, fg }) {
  return (
    <TableHead>
        <TableRow>
            <TableCell
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: fg.tertiary,
                    borderColor: border.primary,
                }}
            >
                Service
            </TableCell>
    
            <TableCell
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: fg.tertiary,
                    borderColor: border.primary,
                }}
            >
                Base price
            </TableCell>
    
            <TableCell
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: fg.tertiary,
                    borderColor: border.primary,
                }}
            >
                Duration
            </TableCell>
    
            <TableCell
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: fg.tertiary,
                    borderColor: border.primary,
                }}
            >
                Status
            </TableCell>
    
            <TableCell
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: fg.tertiary,
                    borderColor: border.primary,
                }}
                align="right"
            >
                Actions
            </TableCell>
        </TableRow>
    </TableHead>
  );
}
