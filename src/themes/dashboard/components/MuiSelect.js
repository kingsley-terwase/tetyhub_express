import { ChevronDownFilled } from "@fluentui/react-icons";
import { fontSizes, radius, inputPadding, inputHeight, spacingTokens } from "@/lib/theme";

/** MUI Select overrides. */
export default function muiSelect({ input, main }) {
  return {
          defaultProps: {
            IconComponent: ChevronDownFilled,
            variant: "outlined",
          },
          styleOverrides: {
            root: {
              fontSize: fontSizes.body1,
              borderRadius: radius[3],
              boxSizing: "border-box",
              padding: `${inputPadding.y} ${inputPadding.x}`,
              height: inputHeight,
              alignItems: "center",
              gap: spacingTokens.sm,
              "& .MuiSelect-select.MuiSelect-filled.MuiFilledInput-input": {
                backgroundColor: `transparent !important`,
                boxShadow: "none !important",
              },
              "&.Mui-error .MuiSelect-select.MuiSelect-filled.MuiFilledInput-input": {
                color: input.filled.error.fg,
              },
            },
            outlined: {
              color: input["outlined"]["default"]["fg"],
              "& fieldset": {
                borderColor: input["outlined"]["default"]["border"],
              },
              "&.MuiSelect-root:hover fieldset": {
                color: input["outlined"]["default"]["fg"],
                borderColor: main.primary,
              },
              "&.MuiSelect-root.Mui-focused fieldset": {
                color: input["outlined"]["default"]["fg"],
                borderColor: main.primary,
                borderWidth: "1px",
              },
              "&.Mui-disabled": {
                color: input["outlined"]["disabled"]["fg"],
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: input["outlined"]["disabled"]["border"],
                },
              },
              "&.Mui-error.MuiOutlinedInput-root": {
                backgroundColor: input.outlined.error.bg,
                color: input.outlined.error.fg,
              },
            },
            filled: {
              boxShadow: "inset 0px 1px 1px rgba(0, 0, 0, 0.25)",
              color: input["filled"]["default"]["fg"],
              backgroundColor: input["filled"]["default"]["bg"],
              "&:hover": {
                color: input["filled"]["default"]["fg"],
                backgroundColor: input["filled"]["default"]["bg"],
              },
              "&.Mui-focused": {
                color: input["filled"]["default"]["fg"],
                backgroundColor: input["filled"]["default"]["bg"],
                borderWidth: 0,
              },
              "&.Mui-disabled": {
                color: input["filled"]["disabled"]["fg"],
                backgroundColor: input["filled"]["disabled"]["bg"],
              },
              "&.Mui-error.MuiFilledInput-root": {
                border: `1px solid ${input.outlined.error.border}`,
                backgroundColor: input.filled.error.bg,
                color: input.filled.error.fg,
              },
            },
            icon: {
              color: input["filled"]["default"]["fg"],
              "&.Mui-disabled": {
                color: input["filled"]["disabled"]["fg"],
              },
            },
          },
        };
}
