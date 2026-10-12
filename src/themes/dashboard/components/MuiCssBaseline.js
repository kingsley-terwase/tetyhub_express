import { fontSizes, typefaces } from "@/lib/theme";

/** MUI CssBaseline overrides. */
export default function muiCssBaseline({ bg, fg, scrollbar }) {
  return {
          styleOverrides: {
            html: {
              fontSize: fontSizes.body1,
              color: fg.primary,
              fontFamily: typefaces.default,
              backgroundColor: bg.primary,
              "& *": {
                "::-webkit-scrollbar": {
                  width: "6px",
                  borderRadius: "999px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: scrollbar.thumb,
                  borderRadius: "999px",
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: scrollbar.track,
                  borderRadius: "999px",
                },
                "&::-webkit-scrollbar-button": {
                  display: "none",
                },
              },
            },
            body: {
              margin: 0,
              padding: 0,
              backgroundColor: bg.primary,
              fontFamily: typefaces.default,
              color: fg.primary,
            },
          },
        };
}
