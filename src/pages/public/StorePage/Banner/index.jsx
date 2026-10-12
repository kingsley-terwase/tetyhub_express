// @ts-nocheck
import { Box } from "@mui/material";
import { STORE } from "../data";

export default function Banner() {
  return (
    <Box
      sx={{
        position: "relative",
        height: { xs: 160, md: 220 },
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={STORE.banner}
        alt=""
        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.35))",
        }}
      />
    </Box>
  );
}
