// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useRef, useMemo } from "react";
import { Box } from "@mui/material";
import { useLogout } from "@/Hooks/auth";

import { NAV_SECTIONS } from "./data";

import Logout from "./Logout";
import MobileScrollablePill from "./MobileScrollablePill";
import MyAccount from "./MyAccount";

/** Customer account hub. Deep-link to a tab with /account?section=orders. */
export default function AccountPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const allItems = useMemo(() => NAV_SECTIONS.flatMap((g) => g.items), []);
  const initial = allItems.some((i) => i.key === params.get("section")) ? params.get("section") : "overview";
  const [activeSection, setSection] = useState(initial);
  const railRef = useRef(null);
  const { logout } = useLogout();

  const setActiveSection = (key) => {
    setSection(key);
    setParams(key === "overview" ? {} : { section: key }, { replace: true });
  };

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <MyAccount fg={fg} />

      {/* mobile: scrollable pill nav */}
      <MobileScrollablePill activeSection={activeSection} allItems={allItems} bg={bg} border={border} fg={fg} main={main} railRef={railRef} setActiveSection={setActiveSection} />

      <Logout activeSection={activeSection} bg={bg} border={border} fg={fg} handleLogout={logout} main={main} navigate={navigate} setActiveSection={setActiveSection} />
    </Box>
  );
}
