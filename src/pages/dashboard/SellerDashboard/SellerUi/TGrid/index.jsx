// @ts-nocheck
import { Box } from "@mui/material";

// Desktop table primitives — used inside a Box with display:{xs:'none', md:'block'}
export function TGrid({ children, cols, sx = {} }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: cols,
        alignItems: "center",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export default TGrid;
