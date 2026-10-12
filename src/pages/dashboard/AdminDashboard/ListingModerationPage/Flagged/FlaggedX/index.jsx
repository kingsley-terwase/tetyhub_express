// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { SectionCard, StatusChip, money } from "../../../data";
import { Warning24Filled, ChatMultiple24Regular, DismissCircle24Regular, CheckmarkCircle24Regular } from "@fluentui/react-icons";
import { palette, typefaces, radiusTokens } from "@/lib/theme";
import MiniAction from "../../MiniAction";

export default function FlaggedX({ border, fg, filtered, main, setStatus }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(3, 1fr)",
        },
        gap: 1.6,
      }}
    >
      {filtered.map((l) => (
        <SectionCard key={l.id} noPadding sx={{ overflow: "hidden" }}>
          <Box
            sx={{
              position: "relative",
              height: 150,
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <Box
              component="img"
              src={l.image}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {l.status === "flagged" && (
              <Stack
                direction="row"
                alignItems="center"
                gap={0.5}
                sx={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  backgroundColor: "rgba(20,10,10,0.85)",
                  borderRadius: 999,
                  px: 1,
                  py: 0.4,
                }}
              >
                <Warning24Filled
                  style={{ fontSize: 13, color: palette.danger }}
                />
                <Typography
                  sx={{ fontSize: 10.5, fontWeight: 700, color: palette.danger }}
                >
                  Flagged
                </Typography>
              </Stack>
            )}
            <Box sx={{ position: "absolute", top: 10, right: 10 }}>
              <StatusChip status={l.status} size="sm" />
            </Box>
          </Box>
    
          <Stack sx={{ p: 1.8 }} gap={0.8}>
            <Typography
              sx={{
                fontSize: 13.5,
                fontWeight: 700,
                color: fg.primary,
                lineHeight: 1.35,
              }}
            >
              {l.title}
            </Typography>
            <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
              {l.seller} · {l.category}
            </Typography>
            <Typography
              sx={{
                fontSize: 13.5,
                fontWeight: 800,
                color: fg.primary,
                fontFamily: typefaces.primary,
              }}
            >
              {money(l.price)}
            </Typography>
    
            {l.reason && (
              <Box
                sx={{
                  backgroundColor: "rgba(248,81,73,0.08)",
                  border: "1px solid rgba(248,81,73,0.25)",
                  borderRadius: radiusTokens.sm ?? 8,
                  px: 1.2,
                  py: 0.8,
                  mt: 0.4,
                }}
              >
                <Typography sx={{ fontSize: 11.5, color: palette.danger }}>
                  {l.reason}
                </Typography>
              </Box>
            )}
    
            <Typography
              sx={{ fontSize: 10.5, color: fg.tertiary, mt: 0.2 }}
            >
              Submitted {l.submitted}
            </Typography>
    
            {(l.status === "pending" || l.status === "flagged") && (
              <Stack direction="row" gap={0.7} sx={{ mt: 1 }}>
                <MiniAction
                  icon={ChatMultiple24Regular}
                  label="Changes"
                  border={border}
                  fg={fg}
                />
                <MiniAction
                  icon={DismissCircle24Regular}
                  label="Reject"
                  tone="danger"
                  onClick={() => setStatus(l.id, "rejected")}
                />
                <MiniAction
                  icon={CheckmarkCircle24Regular}
                  label="Approve"
                  tone="primary"
                  main={main}
                  onClick={() => setStatus(l.id, "approved")}
                />
              </Stack>
            )}
          </Stack>
        </SectionCard>
      ))}
    </Box>
  );
}
