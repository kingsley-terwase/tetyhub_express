// @ts-nocheck
import { IconButton } from "@mui/material";
import { Heart24Filled, Heart24Regular } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

export default function ProductListingCardPart2({ setWishlisted, wishlisted }) {
  return (
    <IconButton
      size="small"
      onClick={(e) => {
        e.stopPropagation();
        setWishlisted((w) => !w);
        // No wishlist endpoint in the collection yet — this is local-only
        // for now. Send me that route when it exists and I'll wire it up.
      }}
      sx={{
        position: "absolute",
        top: { xs: 4, sm: 6 },
        right: { xs: 4, sm: 6 },
        zIndex: 2,
        width: { xs: 30, sm: 32 },
        height: { xs: 30, sm: 32 },
        backgroundColor: "rgba(255,255,255,0.85)",
        "&:hover": { backgroundColor: "#fff" },
      }}
    >
      {wishlisted ? (
        <Heart24Filled style={{ fontSize: 16, color: palette.danger }} />
      ) : (
        <Heart24Regular style={{ fontSize: 16, color: "#111" }} />
      )}
    </IconButton>
  );
}
