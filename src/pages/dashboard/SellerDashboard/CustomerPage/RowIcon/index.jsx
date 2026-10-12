// @ts-nocheck
import { Box } from "@mui/material";

function RowIcon({ icon: Icon, onClick, fg }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        width: 30,
        height: 30,
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: fg.secondary,
        cursor: "pointer",
        "&:hover": { backgroundColor: `${fg.secondary}14` },
      }}
    >
      <Icon style={{ fontSize: 15 }} />
    </Box>
  );
}

export default RowIcon;
