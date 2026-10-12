import { Chip } from "@mui/material";

// @ts-ignore
const StatusTag = ({ label, color }) => (
  <Chip
    label={label}
    size="small"
    sx={{
      backgroundColor: color,
      color: "#fff",
      fontWeight: 700,
      fontSize: 11,
      height: 20,
      borderRadius: "4px",
      border: "none",
      "&:hover": {
        backgroundColor: color,
        filter: "brightness(0.9)",
      },
      "& .MuiChip-label": { px: 1 },
    }}
  />
);

export default StatusTag;
