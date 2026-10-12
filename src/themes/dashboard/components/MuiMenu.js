import { radiusTokens, spacingTokens } from "@/lib/theme";

/** MUI Menu overrides. */
export default function muiMenu({ fg, menu }) {
  return {
          styleOverrides: {
            root: {
              "& .MuiMenu-paper": {
                backgroundColor: menu.bg,
                border: `1px solid ${menu.border}`,
                color: fg.primary,
                borderRadius: radiusTokens.md,
                padding: spacingTokens.xs,
                boxShadow: "none",
              },
              "& .MuiMenu-list.MuiList-padding.MuiList-root": {
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: spacingTokens.xs,
              },
              "& .MuiBackdrop-root.MuiBackdrop-invisible.MuiModal-backdrop": {
                backdropFilter: "none",
                backgroundColor: "transparent",
              },
            },
          },
        };
}
