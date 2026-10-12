import { TableCell, Box, Typography } from "@mui/material";

export default function AiRowPart3({ bg, fg, row }) {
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
          variant="caption"
          fontWeight={600}
          sx={{ color: fg.secondary }}
        >
          {row.model}
        </Typography>
      </Box>
    </TableCell>
  );
}
