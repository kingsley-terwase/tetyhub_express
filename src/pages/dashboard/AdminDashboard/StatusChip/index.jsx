// @ts-nocheck
import { Box } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { STATUS } from "../constants";

function StatusChip({ status, size = "md" }) {
  const s = STATUS[status] ?? STATUS.pending;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.6,
        backgroundColor: s.bg,
        color: s.fg,
        fontSize: size === "sm" ? 10.5 : 11.5,
        fontWeight: 700,
        fontFamily: typefaces.primary,
        borderRadius: 999,
        px: size === "sm" ? 1 : 1.3,
        py: size === "sm" ? 0.35 : 0.5,
        whiteSpace: "nowrap",
      }}
    >
      <Box
        component="span"
        sx={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          backgroundColor: s.fg,
          flexShrink: 0,
        }}
      />
      {s.label}
    </Box>
  );
}

export default StatusChip;
