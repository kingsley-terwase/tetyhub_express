// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";

function RowIcon({ icon: Icon, onClick, fg, danger }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        width: 22,
        height: 22,
        borderRadius: radiusTokens.sm ?? 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: danger ? palette.danger : fg.secondary,
        cursor: "pointer",
        "&:hover": {
          backgroundColor: danger ? "#F04F4F1a" : `${fg.secondary}14`,
        },
      }}
    >
      <Icon style={{ fontSize: 16 }} />
    </Box>
  );
}

export default RowIcon;
