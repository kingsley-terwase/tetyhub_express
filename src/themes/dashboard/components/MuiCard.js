/** MUI Card overrides. */
export default function muiCard({ bg, border, shadow }) {
  return {
          styleOverrides: {
            root: {
              backgroundColor: bg.tertiary,
              border: `1px solid ${border.primary}`,
              boxShadow: shadow.soft,
            },
          },
        };
}
