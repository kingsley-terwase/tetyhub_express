import { radius as radiusScale, fontSizes, typefaces } from "@/lib/theme";

import { createTheme, responsiveFontSizes } from "@mui/material";
import { buildComponents } from "./components";

/** @typedef {import("@/types/color.d.js").ColorContextValue} ColorContextValueProps */

/**
 * @param {Object} params
 * @param {ColorContextValueProps} params.colors
 */
function configureTheme({
  colors: {
    fg,
    bg,
    theme: mode,
    scrollbar,
    button,
    input,
    main,
    menu,
    menuItem,
    status,
    shadow,
    border,
  },
}) {
  const theme = createTheme({
    palette: {
      mode,
      primary: { main: main.primary, contrastText: "#FFFFFF" },
      secondary: { main: main.secondary },
      success: { main: main.success },
      warning: { main: main.warning },
      error: { main: main.error },
      info: { main: main.info },
      background: { default: bg.primary, paper: bg.tertiary },
      text: { primary: fg.primary, secondary: fg.secondary, disabled: fg.disabled },
      divider: border.primary,
    },
    shape: { borderRadius: parseInt(radiusScale[4], 10) },
    typography: {
      fontFamily: typefaces.default,
      h1: {
        fontFamily: typefaces.display,
        fontSize: fontSizes.h1,
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: "-0.02em",
      },
      h2: {
        fontFamily: typefaces.display,
        fontSize: fontSizes.h2,
        fontWeight: 700,
        lineHeight: 1.3,
        letterSpacing: "-0.015em",
      },
      h3: {
        fontFamily: typefaces.display,
        fontSize: fontSizes.h3,
        fontWeight: 700,
        lineHeight: 1.4,
        letterSpacing: "-0.01em",
      },
      caption: {
        textTransform: "unset",
        fontSize: fontSizes.caption,
        lineHeight: 1,
        display: "block",
      },
      body1: {
        fontSize: fontSizes.body1,
        fontWeight: 400,
        lineHeight: 1.5,
      },
      body2: {
        fontSize: fontSizes.body2,
        fontWeight: 400,
        lineHeight: 1.5,
      },
    },
    components: buildComponents({ bg, border, button, fg, input, main, menu, menuItem, mode, scrollbar, shadow, status }),
  });

  return responsiveFontSizes(theme);
}

export default configureTheme;
