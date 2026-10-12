// @ts-nocheck
import { Stack, FormControlLabel, Checkbox, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

export default function RememberMe({ border, fg, main, navigate }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center">
      <FormControlLabel
        control={
          <Checkbox
            size="small"
            sx={{ color: border.primary, "&.Mui-checked": { color: main.primary } }}
          />
        }
        label={
          <Typography sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.secondary }}>
            Remember me
          </Typography>
        }
      />
      <Typography
        onClick={() => navigate("/forgot-password")}
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 13,
          fontWeight: 600,
          color: main.primary,
          cursor: "pointer",
        }}
      >
        Forgot password?
      </Typography>
    </Stack>
  );
}
