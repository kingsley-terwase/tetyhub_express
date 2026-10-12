// @ts-nocheck
import { Box, Typography } from "@mui/material";

function Cell({ children, w, label, fg }) {
  return (
    <Box sx={{ width: { xs: "100%", md: w }, flexShrink: 0 }}>
      {label && (
        <Typography
          sx={{
            fontSize: 10,
            color: fg.tertiary,
            display: { xs: "block", md: "none" },
            mb: 0.1,
          }}
        >
          {label}
        </Typography>
      )}
      {children}
    </Box>
  );
}

export default Cell;
