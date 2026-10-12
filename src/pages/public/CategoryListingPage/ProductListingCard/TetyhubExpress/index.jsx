// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";
import { Star24Filled, Flash20Filled } from "@fluentui/react-icons";

export default function TetyhubExpress({ discount, fg, main, originalPrice, price, product, rating, ratingCount }) {
  return (
    <Stack gap={{ xs: 0.5, sm: 0.6 }} sx={{ p: { xs: 1.1, sm: 1.5 } }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: { xs: 12, sm: 13 },
          color: fg.primary,
          lineHeight: 1.3,
          height: { xs: 31, sm: 34 },
          overflow: "hidden",
        }}
      >
        {product.name}
      </Typography>
    
      <Stack direction="row" alignItems="baseline" gap={0.8}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: { xs: 14.5, sm: 16 },
            fontWeight: 800,
            color: fg.primary,
          }}
        >
          ₦{price.toLocaleString()}
        </Typography>
      </Stack>
      {originalPrice && (
        <Stack
          direction="row"
          alignItems="center"
          gap={0.8}
          sx={{ mt: -0.6 }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 11, sm: 12 },
              color: fg.tertiary,
              textDecoration: "line-through",
            }}
          >
            ₦{originalPrice.toLocaleString()}
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 10.5, sm: 11 },
              fontWeight: 700,
              color: palette.warning,
            }}
          >
            -{discount}%
          </Typography>
        </Stack>
      )}
    
      <Stack direction="row" alignItems="center" gap={0.4} flexWrap="wrap">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star24Filled
            key={i}
            style={{
              fontSize: 12,
              color: i < Math.round(rating) ? palette.warning : "#d1d5db",
            }}
          />
        ))}
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: { xs: 10.5, sm: 11 },
            color: fg.tertiary,
          }}
        >
          ({ratingCount.toLocaleString()})
        </Typography>
      </Stack>
    
      {product.is_featured && (
        <Stack direction="row" alignItems="center" gap={0.4} sx={{ mt: 0.3 }}>
          <Flash20Filled style={{ fontSize: 12, color: main.primary }} />
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 10, sm: 10.5 },
              fontWeight: 700,
              color: main.primary,
            }}
          >
            TetyHub Express
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
