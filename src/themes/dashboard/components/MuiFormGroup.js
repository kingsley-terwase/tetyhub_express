import { spacingTokens } from "@/lib/theme";

/** MUI FormGroup overrides. */
export default function muiFormGroup() {
  return {
          styleOverrides: {
            root: {
              "&.MuiFormGroup-root": {
                gap: spacingTokens.md,
              },
            },
          },
        };
}
