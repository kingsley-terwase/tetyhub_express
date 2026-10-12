import { fontSizes } from "@/lib/theme";

/** MUI FormLabel overrides. */
export default function muiFormLabel({ input, main, status }) {
  return {
          styleOverrides: {
            root: {
              fontSize: fontSizes.caption,
              lineHeight: 1,
              fontWeight: 600,
              color: input.outlined.default.fg,
              "& .MuiFormLabel-asterisk": {
                color: main.error,
              },
              "&.Mui-focused": {
                color: main.primary,
              },
              "&.Mui-error": {
                color: status.error.primary,
              },
            },
          },
        };
}
