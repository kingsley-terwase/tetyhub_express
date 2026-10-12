import { Typography } from "@mui/material";

export default function CurrentXPart1({ cancelColor, i, isCancelled, status }) {
  return (
    isCancelled && i === 0 && (
      <Typography
        variant="caption"
        sx={{
          fontSize: 10,
          color: cancelColor,
          fontWeight: 600,
          textAlign: "center",
          mt: 0.3,
        }}
      >
        {status === "refunded" ? "Refunded" : "Cancelled"}
      </Typography>
    )
  );
}
