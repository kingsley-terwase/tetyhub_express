// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import { Box } from "@mui/material";

import StatsBand from "../HomePage/StatsBand";

import JoinTheMarketplace from "./JoinTheMarketplace";
import Values from "./Values";
import OurStory from "./OurStory";
import Story from "./Story";
import Hero from "./Hero";

export default function AboutPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      {/* Hero */}
      <Hero fg={fg} main={main} />

      {/* Story */}
      <Story fg={fg} main={main} />
      <OurStory fg={fg} main={main} />

      {/* Values */}
      <Values bg={bg} border={border} fg={fg} />

      <StatsBand />

      <JoinTheMarketplace main={main} navigate={navigate} />
    </Box>
  );
}
