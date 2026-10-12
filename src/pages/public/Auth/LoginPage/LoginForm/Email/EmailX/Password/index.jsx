// @ts-nocheck
import { Box, Typography, TextField, InputAdornment } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { LockClosed24Regular, EyeOff24Regular, Eye24Regular } from "@fluentui/react-icons";

export default function Password({ fg, inputSx, password, setPassword, setShowPassword, showPassword }) {
  return (
    <Box>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: fg.secondary,
          mb: 0.6,
        }}
      >
        PASSWORD
      </Typography>
      <TextField
        fullWidth
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        sx={inputSx}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockClosed24Regular style={{ fontSize: 17, color: fg.tertiary }} />
            </InputAdornment>
          ),
          endAdornment: (
            <Box
              onClick={() => setShowPassword((s) => !s)}
              sx={{ cursor: "pointer", display: "flex", color: fg.tertiary }}
            >
              {showPassword ? (
                <EyeOff24Regular style={{ fontSize: 18 }} />
              ) : (
                <Eye24Regular style={{ fontSize: 18 }} />
              )}
            </Box>
          ),
        }}
      />
    </Box>
  );
}
