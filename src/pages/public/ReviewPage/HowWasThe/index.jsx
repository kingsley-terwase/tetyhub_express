// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import ReviewsAreOnly from "./ReviewsAreOnly";
import Submit from "./Submit";
import Tip from "./Tip";
import WrittenReview from "./WrittenReview";
import QuickTags from "./QuickTags";
import StarRating from "./StarRating";
import HowWasThePart1 from "./HowWasThePart1";

export default function HowWasThe({ border, canSubmit, customTip, displayRating, fg, handleSubmit, items, main, navigate, provider, rating, review, selectedTags, setCustomTip, setHoverRating, setRating, setReview, setTip, tagOptions, tip, tipAmount, toggleTag }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 6, md: 8 },
        maxWidth: 640,
        mx: "auto",
      }}
    >
      <HowWasThePart1 border={border} fg={fg} items={items} main={main} provider={provider} />
    
      {/* star rating */}
      <StarRating border={border} displayRating={displayRating} fg={fg} setHoverRating={setHoverRating} setRating={setRating} />
    
      {/* quick tags */}
      <QuickTags border={border} fg={fg} main={main} rating={rating} selectedTags={selectedTags} tagOptions={tagOptions} toggleTag={toggleTag} />
    
      {/* written review */}
      <WrittenReview border={border} fg={fg} provider={provider} rating={rating} review={review} setReview={setReview} />
    
      {/* tip */}
      <Tip border={border} customTip={customTip} fg={fg} main={main} provider={provider} rating={rating} setCustomTip={setCustomTip} setTip={setTip} tip={tip} />
    
      {/* submit */}
      <Submit border={border} canSubmit={canSubmit} handleSubmit={handleSubmit} main={main} tipAmount={tipAmount} />
    
      <Typography
        onClick={() => navigate("/orders")}
        sx={{
          textAlign: "center",
          fontSize: 12.5,
          color: fg.tertiary,
          mt: 1.6,
          cursor: "pointer",
        }}
      >
        Maybe later
      </Typography>
    
      <ReviewsAreOnly fg={fg} />
    </Box>
  );
}
