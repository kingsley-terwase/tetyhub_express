import { radius as radiusScale } from "@/lib/theme";

/** MUI Dialog overrides. */
export default function muiDialog({ border, shadow }) {
  return {
          styleOverrides: {
            paper: {
              borderRadius: radiusScale[8],
              border: `1px solid ${border.primary}`,
              boxShadow: shadow.xl,
            },
          },
        };
}
