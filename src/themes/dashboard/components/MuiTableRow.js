/** MUI TableRow overrides. */
export default function muiTableRow() {
  return {
          styleOverrides: {
            root: {
              "&:last-of-type td": {
                borderBottom: "none",
              },
              "& td": {
                overflow: "hidden",
              },
            },
          },
        };
}
