import { inputPadding, fontSizes, inputHeight, spacingTokens, radius } from "@/lib/theme";

/** MUI OutlinedInput overrides. */
export default function muiOutlinedInput({ input, main }) {
  return {
          styleOverrides: {
            root: {
              padding: `${inputPadding.y} ${inputPadding.x}`,
              fontSize: fontSizes.body1,
              boxSizing: "border-box",
              color: input["outlined"]["default"]["fg"],
              height: inputHeight,
              alignItems: "center",
              gap: spacingTokens.sm,
              borderRadius: radius[3],
              backgroundColor: input["outlined"]["default"]["bg"],
              "&.MuiInputBase-multiline": {
                height: "auto",
                padding: inputPadding.x,
              },
              "& fieldset": {
                borderColor: input["outlined"]["default"]["border"],
              },
              "&.MuiOutlinedInput-root:hover fieldset": {
                borderColor: main.primary,
              },
              "&.MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: main.primary,
                borderWidth: "1px",
              },
              "&.Mui-error": {
                backgroundColor: input.outlined.error.bg,
                color: input.outlined.error.fg,
              },
              "&.Mui-error fieldset.MuiOutlinedInput-notchedOutline": {
                border: `1px solid ${input.outlined.error.border}`,
              },
              "&.Mui-disabled": {
                color: input["outlined"]["disabled"]["fg"],
                backgroundColor: input["outlined"]["disabled"]["bg"],
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: input["outlined"]["disabled"]["border"],
                },
                "& .MuiInputBase-input": {
                  color: input["outlined"]["disabled"]["fg"],
                  "-webkit-text-fill-color": {
                    color: input["outlined"]["disabled"]["fg"],
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: input["outlined"]["disabled"]["placeholder"],
                  opacity: 1,
                },
              },
            },
            input: {
              background: "transparent",
              margin: 0,
              padding: 0,
            },
          },
        };
}
