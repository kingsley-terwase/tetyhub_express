import { Switch as BaseSwitch, styled } from "@mui/material";
import { palette, primaryScale } from "@/lib/theme";
import { surfaces } from "@/config/brand";

const Switch = styled(BaseSwitch)(({ theme }) => ({
  width: 52,
  height: 28,
  padding: 6,
  "& .MuiSwitch-switchBase": {
    margin: 1,
    padding: 0,
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(19px)",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: palette.primary,
        ...theme.applyStyles("dark", {
          backgroundColor: primaryScale[500],
        }),
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: "#FFFFFF",
        border: `2px solid ${palette.primary}`,
        borderBottom: `3px solid ${palette.primary}`,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    boxShadow: "none !important",
    backgroundColor: "#FFFFFF",
    border: `2px solid ${surfaces.light.border}`,
    borderBottom: `3px solid ${surfaces.light.border}`,
    width: 26,
    height: 26,
    borderRadius: "8px",
    ...theme.applyStyles("dark", {
      backgroundColor: "#FFFFFF",
    }),
  },
  "& .MuiSwitch-track": {
    opacity: 1,
    backgroundColor: surfaces.light.textDisabled,
    borderRadius: 20 / 2,
    ...theme.applyStyles("dark", {
      backgroundColor: surfaces.dark.textTertiary,
    }),
  },
}));

export default Switch;
