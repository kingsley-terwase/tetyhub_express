// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { Stack, Box, Typography, Button } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";

function SellerCard({ info, border, fg, main, bg }) {
  const navigate = useNavigate();
  const handleStore = () => navigate("/store");

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      flexWrap={{ xs: "wrap", sm: "nowrap" }}
      gap={1}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm,
        p: 1.2,
        backgroundColor: bg.secondary,
      }}
    >
      <Stack direction="row" alignItems="center" gap={1} sx={{ minWidth: 0 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            backgroundColor: main.primary,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          {info.name.charAt(0)}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" alignItems="center" gap={0.4}>
            <Typography
              noWrap
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
                maxWidth: { xs: 140, sm: "none" },
              }}
            >
              {info.name}
            </Typography>
            <CheckmarkCircle24Filled
              style={{ fontSize: 13, color: main.primary, flexShrink: 0 }}
            />
          </Stack>
          <Typography
            noWrap
            sx={{ fontFamily: typefaces.primary, fontSize: 11, color: fg.tertiary }}
          >
            {info.rating}★ seller · {info.responseRate}% response rate
          </Typography>
        </Box>
      </Stack>
      <Button
        onClick={handleStore}
        size="small"
        variant="outlined"
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 11.5,
          textTransform: "none",
          fontWeight: 700,
          borderColor: main.primary,
          color: main.primary,
          borderRadius: radiusTokens.sm,
          flexShrink: 0,
        }}
      >
        Visit Store
      </Button>
    </Stack>
  );
}

export default SellerCard;
