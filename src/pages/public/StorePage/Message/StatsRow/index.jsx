// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { Star24Filled, Location24Regular, Clock24Regular } from "@fluentui/react-icons";
import { palette, typefaces } from "@/lib/theme";
import { STORE } from "../../data";

export default function StatsRow({ fg }) {
  return (
    <Stack direction="row" flexWrap="wrap" gap={3} sx={{ mb: 2 }}>
      <Stack direction="row" alignItems="center" gap={0.5}>
        <Star24Filled style={{ fontSize: 15, color: palette.warning }} />
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            fontWeight: 700,
            color: fg.primary,
          }}
        >
          {STORE.rating}
        </Typography>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 12.5, color: fg.tertiary }}
        >
          ({STORE.reviewCount} reviews)
        </Typography>
      </Stack>
      <Stack direction="row" alignItems="center" gap={0.5}>
        <Location24Regular style={{ fontSize: 15, color: fg.tertiary }} />
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 12.5, color: fg.tertiary }}
        >
          {STORE.location}
        </Typography>
      </Stack>
      <Stack direction="row" alignItems="center" gap={0.5}>
        <Clock24Regular style={{ fontSize: 15, color: fg.tertiary }} />
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 12.5, color: fg.tertiary }}
        >
          Responds {STORE.responseTime}
        </Typography>
      </Stack>
      <Typography
        sx={{ fontFamily: typefaces.primary, fontSize: 12.5, color: fg.tertiary }}
      >
        {STORE.followers.toLocaleString()} followers · Member since{" "}
        {STORE.memberSince}
      </Typography>
    </Stack>
  );
}
