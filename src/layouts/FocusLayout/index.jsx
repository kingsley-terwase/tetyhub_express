import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import { useColor } from "@/contexts/color";
import FocusFooter from "./FocusFooter";
import FocusHeader from "./FocusHeader";

/** Layout for cart, checkout, order confirmation and order tracking (Jumia-style slim chrome). */
export default function FocusLayout() {
  const { bg } = useColor();
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: bg.primary }}>
      <FocusHeader />
      <Box component="main" sx={{ flexGrow: 1 }}><Outlet /></Box>
      <FocusFooter />
    </Box>
  );
}
