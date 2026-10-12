/** MUI Divider overrides. */
export default function muiDivider({ border }) {
  return {
          styleOverrides: {
            root: {
              borderBottomWidth: "1px",
              borderBottomColor: border.faint,
            },
          },
        };
}
