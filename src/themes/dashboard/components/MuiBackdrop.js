/** MUI Backdrop overrides. */
export default function muiBackdrop({ mode }) {
  return {
          styleOverrides: {
            root: {
              backgroundColor:
                mode === "dark" ? "rgba(4, 6, 16, 0.72)" : "rgba(14, 18, 41, 0.42)",
              backdropFilter: "blur(3px)",
            },
          },
        };
}
