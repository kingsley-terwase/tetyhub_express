import { TableCell, Box, Typography } from "@mui/material";

export default function OrderRowPart1({ bg, fg, row }) {
  return (
    <TableCell>
      <Box
        sx={{
          display: "inline-block",
          px: 1,
          py: 0.3,
          borderRadius: 1,
          backgroundColor: bg.tertiary,
        }}
      >
        <Typography
          sx={{
            fontSize: 12,
            fontFamily: "monospace",
            fontWeight: 700,
            color: fg.secondary,
          }}
        >
          {row.id}
        </Typography>
      </Box>
    </TableCell>
  );
}
