import { TableCell, Stack, Typography, Box } from "@mui/material";

export default function AiRowPart4({ bg, main, row }) {
  return (
    <TableCell>
      <Stack gap={0.4}>
        <Typography
          variant="body2"
          fontWeight={600}
          sx={{ color: row.accuracy >= 90 ? main.success : main.warning }}
        >
          {row.accuracy}%
        </Typography>
        <Box
          sx={{
            height: 4,
            borderRadius: 99,
            backgroundColor: bg.tertiary,
            width: 70,
          }}
        >
          <Box
            sx={{
              height: "100%",
              borderRadius: 99,
              width: `${row.accuracy}%`,
              backgroundColor:
                row.accuracy >= 90 ? main.success : main.warning,
            }}
          />
        </Box>
      </Stack>
    </TableCell>
  );
}
