// @ts-nocheck
import { EmptyState, SectionCard, Avatar } from "../../SellerUi";
import { Star24Regular as StarOutline, Star24Filled } from "@fluentui/react-icons";
import { Stack, Typography, Box } from "@mui/material";
import { palette, radiusTokens } from "@/lib/theme";

export default function YourReply({ border, fg, filtered, main, setReplying }) {
  return (
    filtered.length === 0 ? (
      <EmptyState
        icon={StarOutline}
        title="Nothing here"
        subtitle="You're all caught up."
        fg={fg}
        border={border}
      />
    ) : (
      <Stack gap={1.4}>
        {filtered.map((r) => (
          <SectionCard key={r.id} border={border}>
            <Stack direction="row" gap={1.2}>
              <Avatar name={r.customer} />
              <Stack sx={{ minWidth: 0, flexGrow: 1 }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  gap={1}
                >
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {r.customer}
                    </Typography>
                    <Stack direction="row" gap={0.15}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star24Filled
                          key={i}
                          style={{
                            fontSize: 11,
                            color: i < r.rating ? palette.warning : border.primary,
                          }}
                        />
                      ))}
                    </Stack>
                  </Stack>
                  <Typography
                    sx={{ fontSize: 11, color: fg.tertiary, flexShrink: 0 }}
                  >
                    {r.date}
                  </Typography>
                </Stack>
                <Typography
                  sx={{ fontSize: 11.5, color: fg.tertiary, mt: 0.3 }}
                >
                  {r.item}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: fg.secondary,
                    lineHeight: 1.6,
                    mt: 1,
                  }}
                >
                  {r.comment}
                </Typography>
    
                {r.reply ? (
                  <Box
                    sx={{
                      mt: 1.4,
                      backgroundColor: `${main.primary}0a`,
                      borderRadius: radiusTokens.sm ?? 8,
                      p: 1.4,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: main.primary,
                        mb: 0.4,
                      }}
                    >
                      Your reply
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        color: fg.secondary,
                        lineHeight: 1.5,
                      }}
                    >
                      {r.reply}
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    onClick={() => setReplying(r)}
                    sx={{
                      display: "inline-block",
                      mt: 1.2,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: main.primary,
                      cursor: "pointer",
                    }}
                  >
                    Reply to review
                  </Box>
                )}
              </Stack>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    )
  );
}
