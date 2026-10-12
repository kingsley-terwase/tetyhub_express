// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import StarRow from "../Starrow";
import RatingBreakdown from "./RatingBreakdown";
import ReviewCard from "./ReviewCard";

// Pure content, no nav/state — `activeTab` is owned by ProductDetailPage and
// passed down, since the nav that controls it lives in the sticky sidebar,
// a different part of the tree entirely.
export default function ProductInfoTabs({
  product,
  activeTab,
  border,
  fg,
  main,
  bg,
}) {
  return (
    <Box sx={{ py: { xs: 2.5, sm: 3, md: 4 } }}>
      {activeTab === "description" && (
        <Stack gap={{ xs: 2, sm: 2.5 }} sx={{ maxWidth: 720 }}>
          {product.descriptionSections.map((section) => (
            <Box key={section.heading}>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: { xs: 14, sm: 15 },
                  fontWeight: 700,
                  color: fg.primary,
                  mb: 0.6,
                }}
              >
                {section.heading}
              </Typography>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: { xs: 13, sm: 14 },
                  color: fg.secondary,
                  lineHeight: { xs: 1.65, sm: 1.7 },
                }}
              >
                {section.body}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}

      {activeTab === "specifications" && (
        <Stack gap={1} sx={{ maxWidth: 520 }}>
          {product.specs.map(([label, value]) => (
            <Stack
              key={label}
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              gap={{ xs: 0.3, sm: 1 }}
              sx={{
                py: { xs: 1, sm: 0.9 },
                borderBottom: `1px solid ${border.primary}`,
              }}
            >
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: { xs: 12, sm: 13 },
                  color: fg.tertiary,
                }}
              >
                {label}
              </Typography>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: { xs: 12.5, sm: 13 },
                  fontWeight: 600,
                  color: fg.primary,
                  textAlign: { xs: "left", sm: "right" },
                  maxWidth: { xs: "100%", sm: "60%" },
                }}
              >
                {value}
              </Typography>
            </Stack>
          ))}
        </Stack>
      )}

      {activeTab === "reviews" && (
        <Box sx={{ maxWidth: 640 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            gap={{ xs: 2, sm: 4 }}
            flexWrap="wrap"
            alignItems={{ xs: "center", sm: "flex-start" }}
            sx={{ mb: 2 }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: { xs: 32, sm: 40 },
                  fontWeight: 800,
                  color: fg.primary,
                  lineHeight: 1,
                }}
              >
                {product.rating}.0
              </Typography>
              <StarRow rating={product.rating} size={16} />
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 12,
                  color: fg.tertiary,
                  mt: 0.5,
                }}
              >
                {product.ratingCount.toLocaleString()} ratings
              </Typography>
            </Box>
            <RatingBreakdown
              breakdown={product.ratingBreakdown}
              fg={fg}
              border={border}
            />
          </Stack>

          <Stack>
            {product.reviews.map((review) => (
              <ReviewCard
                key={`${review.name}-${review.date}`}
                review={review}
                fg={fg}
                border={border}
                main={main}
              />
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
