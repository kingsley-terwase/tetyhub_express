import { TableCell, Box, Typography } from "@mui/material";

export default function AiRowPart2({ color, row }) {
  return (
    <TableCell>
      <Box
        sx={{
          display: "inline-block",
          px: 1,
          py: 0.3,
          borderRadius: 1,
          backgroundColor: `${color}22`,
        }}
      >
        <Typography variant="caption" fontWeight={600} sx={{ color }}>
          {row.type}
        </Typography>
      </Box>
    </TableCell>
  );
}
