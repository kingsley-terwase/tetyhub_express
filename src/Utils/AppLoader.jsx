// @ts-nocheck
import { palette } from "@/lib/theme";
import { identity, surfaces } from "@/config/brand";
import { useState, useEffect } from "react";
import { Box } from "@mui/material";

import AppLoaderPart2 from "./AppLoaderPart2";
import AppLoaderPart1 from "./AppLoaderPart1";

export default function AppLoader({
  show = true,
  progress,
  onHidden,
  primary = palette.primary,
  brand = identity.wordmark.first,
  brandAccent = identity.wordmark.second,
  tagline = identity.tagline,
}) {
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(show);

  useEffect(() => {
    if (!show && mounted) {
      setExiting(true);
      const t = setTimeout(() => {
        setMounted(false);
        onHidden?.();
      }, 520);
      return () => clearTimeout(t);
    }
    if (show) {
      setMounted(true);
      setExiting(false);
    }
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;

  const determinate = typeof progress === "number";

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: surfaces.light.page,
        overflow: "hidden",
        opacity: exiting ? 0 : 1,
        transform: exiting ? "scale(1.03)" : "scale(1)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      <AppLoaderPart1 primary={primary} />

      <AppLoaderPart2 brand={brand} brandAccent={brandAccent} primary={primary} tagline={tagline} />
    </Box>
  );
}
