// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useEffect } from "react";
import { Box } from "@mui/material";

import { DOCS } from "./data";
import { useScrollSpy } from "./lib";
import BackToTop from "./BackToTop";
import OnThisPage from "./OnThisPage";
import DocumentSwitcher from "./DocumentSwitcher";
import Hero from "./Hero";

export default function PoliciesPage() {
  const { bg, fg, border, main } = useColor();
  const [docKey, setDocKey] = useState("terms");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const doc = DOCS[docKey];
  const sectionIds = doc.sections.map((s) => s.id);
  const active = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      {/* hero */}
      <Hero fg={fg} main={main} />

      {/* document switcher */}
      <DocumentSwitcher bg={bg} border={border} docKey={docKey} fg={fg} main={main} setDocKey={setDocKey} />

      <OnThisPage active={active} bg={bg} border={border} doc={doc} fg={fg} main={main} scrollTo={scrollTo} />

      {/* back to top */}
      <BackToTop main={main} showBackToTop={showBackToTop} />
    </Box>
  );
}
