// @ts-nocheck

import { Box } from "@mui/material";

import { useReviewPage } from "./useReviewPage";
import HowWasThe from "./HowWasThe";
import RateYourExperience from "./RateYourExperience";
import ThanksForThe from "./ThanksForThe";

export default function ReviewPage() {
  const { bg, border, canSubmit, customTip, displayRating, fg, handleSubmit, items, main, navigate, orderId, provider, rating, review, selectedTags, setCustomTip, setHoverRating, setRating, setReview, setTip, submitted, tagOptions, tip, tipAmount, toggleTag } = useReviewPage();

  if (submitted) {
    return (
      <ThanksForThe bg={bg} fg={fg} main={main} navigate={navigate} provider={provider} tipAmount={tipAmount} />
    );
  }

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <RateYourExperience fg={fg} orderId={orderId} />

      <HowWasThe border={border} canSubmit={canSubmit} customTip={customTip} displayRating={displayRating} fg={fg} handleSubmit={handleSubmit} items={items} main={main} navigate={navigate} provider={provider} rating={rating} review={review} selectedTags={selectedTags} setCustomTip={setCustomTip} setHoverRating={setHoverRating} setRating={setRating} setReview={setReview} setTip={setTip} tagOptions={tagOptions} tip={tip} tipAmount={tipAmount} toggleTag={toggleTag} />
    </Box>
  );
}
