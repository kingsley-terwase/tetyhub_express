import { TableCell, Stack, Box, Typography } from "@mui/material";

export default function OrderRowPart2({ avatarColor, fg, row }) {
  return (
    <TableCell>
      <Stack direction="row" alignItems="center" gap={1.2}>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            backgroundColor: avatarColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1,
            }}
          >
            {row.avatar}
          </Typography>
        </Box>
        <Box>
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{ color: fg.primary }}
          >
            {row.customer}
          </Typography>
          <Typography variant="caption" sx={{ color: fg.tertiary }}>
            {row.email}
          </Typography>
        </Box>
      </Stack>
    </TableCell>
  );
}
