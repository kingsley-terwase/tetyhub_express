// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";

import { FAQ_CATEGORIES } from "./data";
import NoAnswersMatched from "./NoAnswersMatched";
import Header from "./Header";

export default function FAQPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0].key);
  const [openIndex, setOpenIndex] = useState(0);

  const filtered = useMemo(() => {
    if (!query.trim()) {
      return FAQ_CATEGORIES.find((c) => c.key === activeCategory)?.items || [];
    }
    const q = query.toLowerCase();
    return FAQ_CATEGORIES.flatMap((c) => c.items).filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q),
    );
  }, [query, activeCategory]);

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      {/* header */}
      <Header bg={bg} border={border} fg={fg} query={query} setQuery={setQuery} />

      <NoAnswersMatched activeCategory={activeCategory} bg={bg} border={border} fg={fg} filtered={filtered} main={main} navigate={navigate} openIndex={openIndex} query={query} setActiveCategory={setActiveCategory} setOpenIndex={setOpenIndex} />
    </Box>
  );
}
