import { Typography } from "@mui/material";

export default function Current({ active, activeColor }) {
  return (
    active && (
      <Typography
        variant="caption"
        sx={{
          fontSize: 10,
          color: activeColor,
          fontWeight: 600,
          textAlign: "center",
          mt: 0.3,
          animation: "otl-fadeUp .4s ease 200ms both",
        }}
      >
        Current
      </Typography>
    )
  );
}
