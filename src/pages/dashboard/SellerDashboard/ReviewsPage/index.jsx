// @ts-nocheck

import { Box } from "@mui/material";
import { PageHeader, FilterChips } from "../SellerUi";

import ReviewReplyModal from "../Modal/ReviewReplyModal";

import { useReviewsPage } from "./useReviewsPage";
import YourReply from "./YourReply";
import Reviews from "./Reviews";

export default function ReviewsPage() {
  const { avg, bg, border, distribution, fg, filter, filtered, main, replying, reviews, setFilter, setReplying, submitReply, tabs } = useReviewsPage();

  return (
    <Box>
      <PageHeader
        title="Reviews"
        subtitle="What buyers are saying about your store."
        fg={fg}
      />

      <Reviews avg={avg} border={border} distribution={distribution} fg={fg} reviews={reviews} />

      <Box sx={{ mb: 2 }}>
        <FilterChips
          tabs={tabs}
          active={filter}
          onChange={setFilter}
          fg={fg}
          border={border}
          main={main}
        />
      </Box>

      <YourReply border={border} fg={fg} filtered={filtered} main={main} setReplying={setReplying} />

      <ReviewReplyModal
        open={Boolean(replying)}
        onClose={() => setReplying(null)}
        review={replying}
        onSubmit={submitReply}
        fg={fg}
        bg={bg}
        border={border}
        main={main}
      />
    </Box>
  );
}
