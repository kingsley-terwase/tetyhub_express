// @ts-nocheck
import { Box, Typography } from "@mui/material";

function HeadCell({ children, w }) {
  return (
    <Box sx={{ width: w, flexShrink: 0 }}>
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 700,
          color: "text.secondary",
          opacity: 0.6,
          textTransform: "uppercase",
          letterSpacing: 0.4,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

export default HeadCell;
