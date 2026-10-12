import { spacing, fontSizes } from "@/lib/theme";

/** MUI TableCell overrides. */
export default function muiTableCell({ bg, border, fg }) {
  return {
          styleOverrides: {
            root: {
              borderBottom: `1px solid ${border.secondary}`,
              whiteSpace: "nowrap",
              padding: `8px ${spacing[3]}`,
            },
            head: {
              padding: `8px ${spacing[3]}`,
              lineHeight: 1,
              fontSize: fontSizes.caption,
              whiteSpace: "nowrap",
              fontWeight: 600,
              letterSpacing: "0.02em",
              borderBottom: `1px solid ${border.primary}`,
              backgroundColor: bg.secondary,
              color: "#FFFFFF",
              "& *": {
                color: `${fg.secondary} !important`,
              },
            },
            body: {
              color: fg.primary,
              fontWeight: 400,
            },
          },
        };
}
