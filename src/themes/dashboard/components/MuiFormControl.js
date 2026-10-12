import { spacingTokens } from "@/lib/theme";

/** MUI FormControl overrides. */
export default function muiFormControl() {
  return {
          styleOverrides: {
            root: {
              gap: spacingTokens.sm,
            },
          },
        };
}
