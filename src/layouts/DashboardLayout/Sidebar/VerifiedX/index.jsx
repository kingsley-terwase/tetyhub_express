import { Box, Stack, Typography } from "@mui/material";
import { headerHeight, footerHeight } from "../lib";
import { Logo } from "@/components/brand";
import { Fragment } from "react";
import { typefaces, radius, palette } from "@/lib/theme";
import { LABEL } from "../data";
import { NavLink } from "@/components/shared";
import { ShieldCheckmark24Filled, ArrowExitFilled } from "@fluentui/react-icons";
import { alpha } from "@/config/brand";

export default function VerifiedX({ displayName, handleNavigation, isActive, logout, menu, navigate, pathname, selected }) {
  return (
    <Box sx={{ height: "100vh", width: 268, display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
      <Stack direction="row" alignItems="center" sx={{ height: headerHeight, px: 2.5, flexShrink: 0 }}>
        <Logo inverse size={30} onClick={() => navigate("/")} />
      </Stack>
    
      <Box
        sx={{
          px: 1.5,
          pb: 2,
          flexGrow: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
          "&::-webkit-scrollbar": { width: 4 },
          "&::-webkit-scrollbar-thumb": { backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 4 },
        }}
      >
        {menu.map((item, index) => {
          // @ts-ignore — `section` is optional (only the vendor menu uses it)
          const section = item.section;
          // @ts-ignore
          const prev = index > 0 ? menu[index - 1].section : undefined;
          const showLabel = section && section !== "Main" && section !== prev;
          return (
            <Fragment key={item.path + index}>
              {showLabel && (
                <Typography
                  sx={{
                    mt: 2.25,
                    mb: 0.75,
                    px: 1.5,
                    fontFamily: typefaces.display,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: LABEL,
                  }}
                >
                  {section}
                </Typography>
              )}
              <NavLink
                onDark
                nav={item}
                active={isActive(item)}
                onNavigate={() => handleNavigation(item, index)}
                subNavOpen={selected === index}
              />
              {item?.sub && item.sub.length > 0 && (
                <Stack
                  gap="2px"
                  sx={{
                    maxHeight: selected === index ? "500px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.35s ease-in-out",
                  }}
                >
                  {item.sub.map((sub, i) => (
                    <NavLink onDark key={i} nav={sub} active={sub.path === pathname} onNavigate={() => sub.path && navigate(sub.path)} x="32px" />
                  ))}
                </Stack>
              )}
            </Fragment>
          );
        })}
      </Box>
    
      <Box sx={{ p: 1.5, flexShrink: 0, minHeight: footerHeight }}>
        <Stack
          direction="row"
          alignItems="center"
          gap={1.25}
          sx={{
            p: 1.25,
            borderRadius: radius[6],
            backgroundColor: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              borderRadius: radius[4],
              display: "grid",
              placeItems: "center",
              fontFamily: typefaces.display,
              fontWeight: 800,
              fontSize: 14,
              color: palette.primaryDark,
              backgroundColor: palette.accent,
            }}
          >
            {String(displayName).trim().charAt(0).toUpperCase()}
          </Box>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 600, color: "#fff", lineHeight: 1.3 }}>
              {displayName}
            </Typography>
            <Stack direction="row" alignItems="center" gap={0.5}>
              <ShieldCheckmark24Filled style={{ fontSize: 12, color: alpha(palette.success, 1) }} />
              <Typography sx={{ fontSize: 11.5, color: "rgba(255,255,255,0.6)" }}>Verified</Typography>
            </Stack>
          </Box>
          <ArrowExitFilled
            aria-label="Log out"
            fontSize={20}
            style={{ cursor: "pointer", color: "rgba(255,255,255,0.65)", flexShrink: 0 }}
            onClick={() => logout()}
          />
        </Stack>
      </Box>
    </Box>
  );
}
