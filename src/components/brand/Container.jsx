import { Box } from "@mui/material";
import { layout } from "@/lib/theme";

/** Centered page-width wrapper — width comes from brand.shape.container. */
export default function Container({ children, sx, ...rest }) {
  return (
    <Box
      {...rest}
      sx={{
        width: "100%",
        maxWidth: layout.container,
        mx: "auto",
        px: { xs: 2, sm: 3, md: 4 },
        boxSizing: "border-box",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
