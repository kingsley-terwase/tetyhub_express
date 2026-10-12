import { spacingTokens, fontSizes } from "@/lib/theme";

/** MUI FormControlLabel overrides. */
export default function muiFormControlLabel({ fg, main }) {
  return {
          styleOverrides: {
            root: {
              "&.MuiFormControlLabel-root": {
                margin: 0,
                "& .MuiFormControlLabel-label": {
                  fontWeight: 400,
                  lineHeight: 1,
                  marginLeft: spacingTokens.md,
                  color: fg.primary,
                  fontSize: fontSizes.body1,
                },
                "&:focus-within .MuiFormControlLabel-label": {
                  color: main.primary,
                },
              },
            },
          },
        };
}
