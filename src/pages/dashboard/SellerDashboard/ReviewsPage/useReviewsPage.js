// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { REVIEWS } from "./data";

/** State, data and handlers for ReviewsPage. */
export function useReviewsPage() {
  const { fg, bg, border, main } = useColor();
  const [reviews, setReviews] = useState(REVIEWS);
  const [filter, setFilter] = useState("all");
  const [replying, setReplying] = useState(null);

  const avg = (
    reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  ).toFixed(1);
  const distribution = useMemo(() => {
    const d = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => (d[r.rating] += 1));
    return d;
  }, [reviews]);

  const tabs = [
    { key: "all", label: "All", count: reviews.length },
    {
      key: "unanswered",
      label: "Needs reply",
      count: reviews.filter((r) => !r.reply).length,
    },
  ];

  const filtered = reviews.filter((r) => (filter === "all" ? true : !r.reply));

  const submitReply = (review, text) =>
    setReviews((rs) =>
      rs.map((r) => (r.id === review.id ? { ...r, reply: text } : r)),
    );

  return { avg, bg, border, distribution, fg, filter, filtered, main, replying, reviews, setFilter, setReplying, submitReply, tabs };
}
