// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";

import { REVIEWS } from "./data";
import ReviewsModerationPagePart3 from "./ReviewsModerationPagePart3";
import ReviewsModerationPagePart2 from "./ReviewsModerationPagePart2";
import ReviewsModerationPagePart1 from "./ReviewsModerationPagePart1";

export default function ReviewsModerationPage() {
  const { fg, border } = useColor();
  const [tab, setTab] = useState("flagged");
  const [query, setQuery] = useState("");
  const [reviews, setReviews] = useState(REVIEWS);

  const counts = useMemo(
    () => ({
      flagged: reviews.filter((r) => r.status === "flagged").length,
      approved: reviews.filter((r) => r.status === "approved").length,
      removed: reviews.filter((r) => r.status === "removed").length,
    }),
    [reviews],
  );

  const filtered = reviews.filter(
    (r) =>
      r.status === tab &&
      (r.reviewer.toLowerCase().includes(query.toLowerCase()) ||
        r.target.toLowerCase().includes(query.toLowerCase())),
  );

  const setStatus = (id, status) =>
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  return (
    <Box>
      <ReviewsModerationPagePart1 counts={counts} />

      <ReviewsModerationPagePart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <ReviewsModerationPagePart3 border={border} fg={fg} filtered={filtered} setStatus={setStatus} tab={tab} />
    </Box>
  );
}
