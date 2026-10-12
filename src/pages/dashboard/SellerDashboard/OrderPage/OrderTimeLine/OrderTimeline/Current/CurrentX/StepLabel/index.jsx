import { Typography } from "@mui/material";

export default function StepLabel({ active, done, fg, i, step }) {
  return (
    <Typography
      variant="caption"
      sx={{
        mt: 1,
        textAlign: "center",
        fontSize: 11,
        fontWeight: active ? 700 : done ? 500 : 400,
        color: active
          ? fg.primary
          : done
            ? fg.secondary
            : fg.tertiary,
        letterSpacing: active ? "0.02em" : 0,
        animation:
          done || active
            ? `otl-fadeUp .4s ease ${i * 70 + 100}ms both`
            : "none",
      }}
    >
      {step}
    </Typography>
  );
}
