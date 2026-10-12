// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { TAGS_BY_RATING } from "./data";

/** State, data and handlers for ReviewPage. */
export function useReviewPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const orderId = state.orderId || "TH-482913";
  const provider = state.provider || { name: "SparkleCo" };
  const items = state.items || [
    { id: "c1", title: "Deep home window cleaning (up to 3 rooms)" },
  ];

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [review, setReview] = useState("");
  const [tip, setTip] = useState(null);
  const [customTip, setCustomTip] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const displayRating = hoverRating || rating;
  const tagOptions =
    displayRating >= 4 || (!displayRating && true)
      ? TAGS_BY_RATING.high
      : TAGS_BY_RATING.low;

  const toggleTag = (tag) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  const tipAmount = tip === "custom" ? Number(customTip) || 0 : tip || 0;

  const canSubmit = rating > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    // Wire this up to your real reviews/tips API.
    setSubmitted(true);
  };

  return { bg, border, canSubmit, customTip, displayRating, fg, handleSubmit, items, main, navigate, orderId, provider, rating, review, selectedTags, setCustomTip, setHoverRating, setRating, setReview, setTip, submitted, tagOptions, tip, tipAmount, toggleTag };
}
