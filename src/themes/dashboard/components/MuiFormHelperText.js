import { fontSizes } from "@/lib/theme";

/** MUI FormHelperText overrides. */
export default function muiFormHelperText({ fg, status }) {
  return {
          styleOverrides: {
            root: {
              fontSize: fontSizes.caption,
              marginLeft: 0,
              marginRight: 0,
              color: fg.secondary,
              lineHeight: 1,
              fontWeight: 400,
              "&.center": {
                textAlign: "center",
              },
              "&.Mui-error": {
                fontWeight: 400,
                color: status.error.primary,
              },
            },
          },
        };
}
