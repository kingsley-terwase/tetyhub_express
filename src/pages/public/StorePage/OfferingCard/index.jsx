// @ts-nocheck
import { paths } from "@/lib/slug";
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, typefaces, palette } from "@/lib/theme";
import { Star24Filled } from "@fluentui/react-icons";

function OfferingCard({ item }) {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  return (
    <Box
      onClick={() =>
        navigate(
          item.type === "product"
            ? paths.product(item)
            : `/services/${item.id}`,
        )
      }
      sx={{
        borderRadius: radiusTokens.md,
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.secondary,
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 16px 28px -16px rgba(0,0,0,0.3)",
        },
        "&:hover .off-img": { transform: "scale(1.07)" },
      }}
    >
      <Box sx={{ position: "relative", height: 150, overflow: "hidden" }}>
        <Box
          component="img"
          className="off-img"
          src={item.image}
          alt={item.name}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.4s ease",
          }}
        />
        {item.type === "service" && (
          <Box
            sx={{
              position: "absolute",
              top: 8,
              left: 8,
              px: 1,
              py: 0.25,
              borderRadius: radiusTokens.sm,
              backgroundColor: main.primary,
            }}
          >
            <Typography sx={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>
              SERVICE
            </Typography>
          </Box>
        )}
      </Box>
      <Stack gap={0.5} sx={{ p: 1.5 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            fontWeight: 600,
            color: fg.primary,
          }}
          noWrap
        >
          {item.name}
        </Typography>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 14,
              fontWeight: 800,
              color: fg.primary,
            }}
          >
            ₦{item.price.toLocaleString()}
          </Typography>
          <Stack direction="row" alignItems="center" gap={0.3}>
            <Star24Filled style={{ fontSize: 13, color: palette.warning }} />
            <Typography
              sx={{ fontFamily: typefaces.primary, fontSize: 12, color: fg.tertiary }}
            >
              {item.rating}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

export default OfferingCard;
