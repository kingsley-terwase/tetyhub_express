// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

function SectionLabel({ children, action, onAction }) {
  const { fg, main } = useColor();
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{ mb: 1.2 }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.06em",
          color: fg.tertiary,
        }}
      >
        {children}
      </Typography>
      {action && (
        <Typography
          onClick={onAction}
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 12,
            fontWeight: 700,
            color: main.primary,
            cursor: "pointer",
          }}
        >
          {action}
        </Typography>
      )}
    </Stack>
  );
}

export default SectionLabel;
