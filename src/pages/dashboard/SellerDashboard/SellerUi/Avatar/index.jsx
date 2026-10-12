// @ts-nocheck
import { Box } from "@mui/material";
import { avatarColor, initials } from "../lib";

function Avatar({ name, size = 34 }) {
  const color = avatarColor(name);
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: `${color}26`,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.33,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {initials(name)}
    </Box>
  );
}

export default Avatar;
