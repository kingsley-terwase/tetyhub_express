// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { Star24Regular } from "@fluentui/react-icons";
import { radiusTokens } from "@/lib/theme";
import SectionHeader from "../SectionHeader";
import { PENDING_REVIEWS } from "../data";
import SectionCard from "../SectionCard";
import EmptyState from "../EmptyState";

function ReviewsSection({ navigate, bg, fg, border, main }) {
  return (
    <Box>
      <SectionHeader
        title="Pending Reviews"
        subtitle="Share feedback on your completed orders."
        fg={fg}
      />
      {PENDING_REVIEWS.length === 0 ? (
        <SectionCard border={border} bg={bg}>
          <EmptyState
            icon={Star24Regular}
            title="Nothing to review"
            body="Completed orders awaiting your feedback will appear here."
            fg={fg}
            main={main}
          />
        </SectionCard>
      ) : (
        <Stack gap={1.2}>
          {PENDING_REVIEWS.map((r) => (
            <SectionCard key={r.id} border={border} bg={bg}>
              <Stack direction="row" alignItems="center" gap={1.4}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: radiusTokens.sm ?? 8,
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Box
                    component="img"
                    src={r.image}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
                <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography
                    sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
                  >
                    {r.item}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
                    {r.provider} · {r.date}
                  </Typography>
                </Stack>
                <Box
                  onClick={() =>
                    navigate("/review", {
                      state: {
                        orderId: r.id,
                        provider: { name: r.provider },
                        items: [{ title: r.item }],
                      },
                    })
                  }
                  sx={{
                    backgroundColor: main.primary,
                    color: "#fff",
                    borderRadius: radiusTokens.sm ?? 8,
                    px: 1.8,
                    py: 0.9,
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  Leave a review
                </Box>
              </Stack>
            </SectionCard>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default ReviewsSection;
