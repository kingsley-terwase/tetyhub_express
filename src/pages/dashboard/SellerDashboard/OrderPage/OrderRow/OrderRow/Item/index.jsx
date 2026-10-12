import { TableCell, Typography } from "@mui/material";

export default function Item({ fg, row }) {
  return (
    <>
    <TableCell>
            <Typography variant="body2" sx={{ color: fg.secondary }}>
              {row.date}
            </Typography>
          </TableCell>
    
          <TableCell>
            <Typography
              variant="body2"
              fontWeight={500}
              sx={{ color: fg.secondary }}
            >
              {row.items} item{row.items !== 1 ? "s" : ""}
            </Typography>
          </TableCell>
    
          <TableCell>
            <Typography variant="body2" fontWeight={700} sx={{ color: fg.primary }}>
              ${row.total.toFixed(2)}
            </Typography>
          </TableCell>
    </>
  );
}
