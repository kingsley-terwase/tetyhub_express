// @ts-nocheck
import { Box, Typography, TextField, InputAdornment } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { Mail24Regular } from "@fluentui/react-icons";

export default function Email({ email, fg, inputSx, setEmail }) {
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
        EMAIL
      </Typography>
      <TextField
        fullWidth
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        sx={inputSx}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Mail24Regular style={{ fontSize: 17, color: fg.tertiary }} />
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
}
