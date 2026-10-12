// @ts-nocheck
import { Box } from "@mui/material";
import { PROVIDER } from "../../../data";
import { radiusTokens, typefaces } from "@/lib/theme";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";

export default function MarkAsComplete({ cancelled, items, main, navigate, orderId, stageIndex }) {
  return (
    stageIndex >= 1 && !cancelled && (
      <Box
        onClick={() =>
          navigate("/review", {
            state: { orderId, provider: PROVIDER, items },
          })
        }
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.9,
          backgroundColor: main.primary,
          color: "#fff",
          borderRadius: radiusTokens.md,
          py: 1.3,
          cursor: "pointer",
          fontFamily: typefaces.primary,
          fontWeight: 700,
          fontSize: 14,
        }}
      >
        <CheckmarkCircle24Filled style={{ fontSize: 17 }} />
        Mark as complete
      </Box>
    )
  );
}
