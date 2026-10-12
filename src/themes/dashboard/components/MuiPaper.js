/** MUI Paper overrides. */
export default function muiPaper({ bg, fg }) {
  return {
          styleOverrides: {
            root: {
              backgroundImage: "none",
              backgroundColor: bg.tertiary,
              color: fg.primary,
            },
          },
        };
}
