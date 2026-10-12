// @ts-nocheck
import { Box } from "@mui/material";

function IconCircle({ icon: Icon, onClick, main, border }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: `1px solid ${border.primary}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "border-color 0.15s ease",
        "&:hover": { borderColor: main.primary },
      }}
    >
      <Icon style={{ fontSize: 16, color: main.primary }} />
    </Box>
  );
}

export default IconCircle;
