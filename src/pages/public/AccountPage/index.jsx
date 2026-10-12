// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useMemo } from "react";
import { Box } from "@mui/material";

import { NAV_SECTIONS } from "./data";

import Logout from "./Logout";
import MobileScrollablePill from "./MobileScrollablePill";
import MyAccount from "./MyAccount";

export default function AccountPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");
  const railRef = useRef(null);

  const scrollRail = (dir) =>
    railRef.current?.scrollBy({ left: dir * 200, behavior: "smooth" });

  const allItems = useMemo(() => NAV_SECTIONS.flatMap((g) => g.items), []);
  const activeLabel =
    allItems.find((i) => i.key === activeSection)?.label ?? "My Account";

  const handleLogout = () => {
    // Wire this up to your real auth/session logout.
    navigate("/");
  };

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <MyAccount fg={fg} />

      {/* mobile: scrollable pill nav */}
      <MobileScrollablePill activeSection={activeSection} allItems={allItems} bg={bg} border={border} fg={fg} main={main} railRef={railRef} setActiveSection={setActiveSection} />

      <Logout activeSection={activeSection} bg={bg} border={border} fg={fg} handleLogout={handleLogout} main={main} navigate={navigate} setActiveSection={setActiveSection} />
    </Box>
  );
}
