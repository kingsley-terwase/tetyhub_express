import { fontSizes, spacing, radius } from "@/lib/theme";

/** MUI MenuItem overrides. */
export default function muiMenuItem({ main, menuItem, mode }) {
  return {
          styleOverrides: {
            root: {
              fontSize: fontSizes.body1,
              backgroundColor: menuItem["default"]["bg"],
              color: menuItem["default"]["fg"],
              padding: `${spacing[2]} ${spacing[3]}`,
              borderBottom: "none",
              borderRadius: radius[3],
              fontWeight: 400,
              "&:hover": {
                backgroundColor: menuItem["hover"]["bg"],
                color: menuItem["hover"]["fg"],
              },
              "&.Mui-selected": {
                backgroundColor: main.primary,
                color: mode === "dark" ? "#000000" : "#FFFFFF",
              },
              "&.Mui-selected:hover": {
                backgroundColor: menuItem["hover"]["bg"],
                color: menuItem["hover"]["fg"],
              },
            },
          },
        };
}
