import { radius as radiusScale } from "@/lib/theme";

/** MUI Tooltip overrides. */
export default function muiTooltip({ bg, fg, mode }) {
  return {
          styleOverrides: {
            tooltip: {
              backgroundColor: mode === "dark" ? bg.raised : fg.primary,
              color: mode === "dark" ? fg.primary : bg.primary,
              fontSize: "12px",
              fontWeight: 500,
              borderRadius: radiusScale[3],
            },
          },
        };
}
