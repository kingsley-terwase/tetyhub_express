import { Box } from "@mui/material";
import { identity } from "@/config/brand";

const SRC = {
  full: "/tetyhub-wordmark.png",
  fullLight: "/tetyhub-wordmark-light.png",
  icon: "/tetyhub-logo.png",
};

/**
 * The real TetyHub logo.
 * @param {{ size?: number, inverse?: boolean, iconOnly?: boolean, onClick?: () => void, sx?: Record<string, any>, className?: string }} props
 *  - size: height in px
 *  - inverse: use the white-lettered wordmark for dark backgrounds
 *  - iconOnly: just the shopping-bag mark
 */
export default function Logo({ size = 40, inverse = false, iconOnly = false, onClick, sx, className }) {
  const src = iconOnly ? SRC.icon : inverse ? SRC.fullLight : SRC.full;
  return (
    <Box
      component="img"
      src={src}
      alt={identity.name}
      className={className}
      onClick={onClick}
      draggable={false}
      sx={{
        height: size,
        width: "auto",
        display: "block",
        flexShrink: 0,
        cursor: onClick ? "pointer" : "default",
        userSelect: "none",
        ...sx,
      }}
    />
  );
}
