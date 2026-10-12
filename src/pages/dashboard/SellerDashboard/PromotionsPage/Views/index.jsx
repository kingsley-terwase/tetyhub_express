// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { SectionCard, Pill, GhostButton } from "../../SellerUi";
import { ArrowUpRight24Regular } from "@fluentui/react-icons";

export default function Views({ border, fg, listings, main, setBoosting }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
        gap: { xs: 1.6, sm: 2 },
      }}
    >
      {listings.map((l) => (
        <SectionCard
          key={l.id}
          border={border}
          sx={{ p: 0, overflow: "hidden" }}
        >
          <Box sx={{ height: 120, overflow: "hidden" }}>
            <Box
              component="img"
              src={l.image}
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>
          <Stack sx={{ p: 1.8 }} gap={1}>
            <Typography
              noWrap
              sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
            >
              {l.title}
            </Typography>
            <Stack direction="row" gap={1.4}>
              <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                {l.views} views
              </Typography>
              <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                {l.clicks} clicks
              </Typography>
            </Stack>
            {l.boosted ? (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Pill
                  label="Boosted"
                  tone="brand"
                  icon={ArrowUpRight24Regular}
                />
                <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                  {l.endsIn}
                </Typography>
              </Stack>
            ) : (
              <GhostButton
                fg={fg}
                border={border}
                main={main}
                onClick={() => setBoosting(l)}
              >
                Boost this listing
              </GhostButton>
            )}
          </Stack>
        </SectionCard>
      ))}
    </Box>
  );
}
