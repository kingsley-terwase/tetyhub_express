import { Box, Stack } from "@mui/material";
import { Outlet, useNavigate } from "react-router";
import { useState } from "react";
import { Logo } from "@/components/brand";
import { ThemeToggleButton } from "@/components/ui";
import { useColor } from "@/contexts/color";
import { spacingTokens } from "@/lib/theme";
import BrandPanel from "./BrandPanel";

export default function AuthLayout() {
  const navigate = useNavigate();
  const { bg, theme, toggleTheme } = useColor();
  const [spinning, setSpinning] = useState(false);

  const handleToggle = () => {
    if (spinning) return;
    setSpinning(true);
    toggleTheme();
    setTimeout(() => setSpinning(false), 500);
  };

  return (
    <Box display="grid" gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }} sx={{ minHeight: "100svh" }}>
      <Box sx={{ backgroundColor: bg.tertiary, position: "relative" }}>
        <Stack
          className="th-slide-up"
          justifyContent="center"
          gap={spacingTokens.xl}
          sx={{ minHeight: "100svh", mx: "auto", width: "100%", maxWidth: 400, boxSizing: "border-box", py: spacingTokens.lg, px: spacingTokens.md }}
        >
          <Logo size={44} onClick={() => navigate("/")} />
          <Outlet />
        </Stack>
        <Box sx={{ position: "absolute", top: 20, right: 20 }}>
          <ThemeToggleButton spinning={spinning} isDark={theme === "dark"} onToggle={handleToggle} />
        </Box>
      </Box>
      <BrandPanel />
    </Box>
  );
}
