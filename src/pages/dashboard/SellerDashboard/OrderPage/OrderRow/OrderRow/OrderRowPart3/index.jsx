import { TableCell, Box, Typography } from "@mui/material";
import { channelColors } from "../../data";
import { palette } from "@/lib/theme";

export default function OrderRowPart3({ row }) {
  return (
    <TableCell>
      <Box
        sx={{
          display: "inline-block",
          px: 1,
          py: 0.3,
          borderRadius: 1,
          backgroundColor: `${channelColors[row.channel] ?? palette.primary}22`,
        }}
      >
        <Typography
          variant="caption"
          fontWeight={600}
          sx={{ color: channelColors[row.channel] ?? palette.primary }}
        >
          {row.channel}
        </Typography>
      </Box>
    </TableCell>
  );
}
