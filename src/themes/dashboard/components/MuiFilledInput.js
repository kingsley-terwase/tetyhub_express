import { fontSizes, radius, inputPadding, inputHeight, spacingTokens } from "@/lib/theme";

/** MUI FilledInput overrides. */
export default function muiFilledInput({ input, main }) {
  return {
          defaultProps: {
            disableUnderline: true,
          },
          styleOverrides: {
            root: {
              boxShadow: "inset 0px 2px 2px rgba(0, 0, 0, 0.2) !important",
              fontSize: fontSizes.body1,
              boxSizing: "border-box",
              borderRadius: radius[3],
              color: input["filled"]["default"]["fg"],
              padding: `${inputPadding.y} ${inputPadding.x}`,
              height: inputHeight,
              alignItems: "center",
              gap: spacingTokens.sm,
              "&.MuiInputBase-multiline": {
                height: "auto",
                padding: inputPadding.x,
              },
              backgroundColor: input["filled"]["default"]["bg"],
              border: `1px solid ${input["filled"]["default"]["border"]}`,
              "&:hover": {
                borderColor: main.primary,
                backgroundColor: input["filled"]["default"]["bg"],
              },
              "&.Mui-focused": {
                borderColor: main.primary,
                borderWidth: "1px",
                backgroundColor: input["filled"]["default"]["bg"],
              },
              "&.Mui-error": {
                border: `1px solid ${input.outlined.error.border}`,
                backgroundColor: input.filled.error.bg,
                color: input.filled.error.fg,
              },
              "&.Mui-disabled": {
                color: input["filled"]["disabled"]["fg"],
                backgroundColor: input["filled"]["disabled"]["bg"],
                border: `1px solid ${input["filled"]["disabled"]["border"]}`,
                "& .MuiInputBase-input": {
                  color: input["filled"]["disabled"]["fg"],
                  "-webkit-text-fill-color": {
                    color: input["filled"]["disabled"]["fg"],
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: input["filled"]["disabled"]["placeholder"],
                  opacity: 1,
                },
              },
            },
            input: {
              background: "transparent !important",
              margin: "0 !important",
              padding: "0 !important",
            },
          },
        };
}
