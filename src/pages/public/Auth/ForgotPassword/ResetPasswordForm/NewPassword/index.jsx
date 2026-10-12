// @ts-nocheck
import { Box, Stack, Typography, TextField, InputAdornment, Button } from "@mui/material";
import { typefaces, palette, radiusTokens } from "@/lib/theme";
import { LockClosed24Regular, EyeOff24Regular, Eye24Regular } from "@fluentui/react-icons";

export default function NewPassword({ confirmPassword, fg, handleSubmit, inputSx, loading, main, password, setConfirmPassword, setPassword, setShowPassword, showPassword }) {
  return (
    <Box component="form" onSubmit={handleSubmit}>
        <Stack gap={2}>
            <Box>
                <Typography sx={{ fontFamily: typefaces.primary, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: fg.secondary, mb: 0.6 }}>
                    NEW PASSWORD
                </Typography>
                <TextField
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    sx={inputSx}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <LockClosed24Regular style={{ fontSize: 17, color: fg.primary }} />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <Box onClick={() => setShowPassword((s) => !s)} sx={{ cursor: "pointer", display: "flex", color: fg.primary }}>
                                {showPassword ? <EyeOff24Regular style={{ fontSize: 18 }} /> : <Eye24Regular style={{ fontSize: 18 }} />}
                            </Box>
                        ),
                    }}
                />
            </Box>
    
            <Box>
                <Typography sx={{ fontFamily: typefaces.primary, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: fg.secondary, mb: 0.6 }}>
                    CONFIRM PASSWORD
                </Typography>
                <TextField
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    sx={inputSx}
                />
                {confirmPassword && password !== confirmPassword && (
                    <Typography sx={{ fontSize: 11.5, color: palette.danger, mt: 0.5 }}>Passwords don't match</Typography>
                )}
            </Box>
    
            <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={loading || password.length < 8 || password !== confirmPassword}
                sx={{
                    backgroundColor: main.primary,
                    borderRadius: radiusTokens.md,
                    textTransform: "none",
                    fontFamily: typefaces.primary,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    py: 1.3,
                    mt: 0.5,
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": { transform: "translateY(-2px)", boxShadow: `0 12px 24px -10px ${main.primary}88` },
                }}
            >
                RESET PASSWORD →
            </Button>
        </Stack>
    </Box>
  );
}
