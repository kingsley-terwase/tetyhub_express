// @ts-nocheck
import { Box } from "@mui/material";

export default function ProductListingCardPart3({ image, product }) {
  return (
    <Box
      sx={{
        height: { xs: 128, sm: 160 },
        overflow: "hidden",
        backgroundColor: "#fff",
      }}
    >
      <Box
        component="img"
        className="plc-img"
        src={image}
        alt={product.name}
        loading="lazy"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          transition: "transform 0.4s ease",
        }}
      />
    </Box>
  );
}
