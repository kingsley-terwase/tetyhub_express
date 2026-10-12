import { spacingTokens } from "@/lib/theme";

/** MUI CardContent overrides. */
export default function muiCardContent() {
  return {
          styleOverrides: {
            root: {
              padding: `${spacingTokens.md} !important`,
            },
          },
        };
}
