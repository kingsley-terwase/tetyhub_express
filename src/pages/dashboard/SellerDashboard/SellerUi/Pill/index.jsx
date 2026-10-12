// @ts-nocheck
import { Stack } from "@mui/material";
import { TONES } from "../data";

function Pill({ label, tone = "neutral", icon: Icon, sx = {} }) {
  const color = TONES[tone] || tone;
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={0.5}
      sx={{
        display: "inline-flex",
        backgroundColor: `${color}1c`,
        color,
        borderRadius: 999,
        px: 1.1,
        py: 0.4,
        fontSize: 11.5,
        fontWeight: 700,
        whiteSpace: "nowrap",
        width: "fit-content",
        ...sx,
      }}
    >
      {Icon && <Icon style={{ fontSize: 12 }} />}
      {label}
    </Stack>
  );
}

export default Pill;
