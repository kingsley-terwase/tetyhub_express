// @ts-nocheck
import { SectionCard, EmptyState, Avatar, RowAction } from "../../data";
import { Star24Regular, Star24Filled, Warning24Filled, CheckmarkCircle24Regular, DeleteDismiss24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";
import { palette, radiusTokens } from "@/lib/theme";

export default function ReviewsModerationPagePart3({ border, fg, filtered, setStatus, tab }) {
  return (
    filtered.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Star24Regular}
          title={`No ${tab} reviews`}
          subtitle="Nothing to review in this view."
        />
      </SectionCard>
    ) : (
      <Stack gap={1.4}>
        {filtered.map((r) => (
          <SectionCard key={r.id}>
            <Stack direction={{ xs: "column", md: "row" }} gap={1.6}>
              <Stack
                direction="row"
                alignItems="center"
                gap={1.2}
                sx={{ flex: "0 0 auto", md: { flex: "0 0 200px" } }}
              >
                <Avatar name={r.reviewer} />
                <Stack sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                    noWrap
                  >
                    {r.reviewer}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11.5, color: fg.tertiary }}
                    noWrap
                  >
                    on {r.target} · {r.date}
                  </Typography>
                </Stack>
              </Stack>
    
              <Stack sx={{ flexGrow: 1, minWidth: 0 }} gap={0.8}>
                <Stack direction="row" gap={0.2}>
                  {[1, 2, 3, 4, 5].map((n) =>
                    n <= r.rating ? (
                      <Star24Filled
                        key={n}
                        style={{ fontSize: 14, color: palette.warning }}
                      />
                    ) : (
                      <Star24Regular
                        key={n}
                        style={{ fontSize: 14, color: border.primary }}
                      />
                    ),
                  )}
                </Stack>
                <Typography
                  sx={{ fontSize: 13, color: fg.secondary, lineHeight: 1.5 }}
                >
                  "{r.text}"
                </Typography>
                {r.reason && (
                  <Stack
                    direction="row"
                    alignItems="center"
                    gap={0.6}
                    sx={{
                      backgroundColor: "rgba(248,81,73,0.08)",
                      border: "1px solid rgba(248,81,73,0.25)",
                      borderRadius: radiusTokens.sm ?? 8,
                      px: 1.2,
                      py: 0.7,
                      width: "fit-content",
                      maxWidth: "100%",
                    }}
                  >
                    <Warning24Filled
                      style={{
                        fontSize: 13,
                        color: palette.danger,
                        flexShrink: 0,
                      }}
                    />
                    <Typography sx={{ fontSize: 11.5, color: palette.danger }}>
                      {r.reason}
                    </Typography>
                  </Stack>
                )}
              </Stack>
    
              {r.status === "flagged" && (
                <Stack
                  direction={{ xs: "row", md: "column" }}
                  gap={0.7}
                  sx={{ flexShrink: 0 }}
                >
                  <RowAction
                    icon={CheckmarkCircle24Regular}
                    label="Keep"
                    tone="primary"
                    onClick={() => setStatus(r.id, "approved")}
                  />
                  <RowAction
                    icon={DeleteDismiss24Regular}
                    label="Remove"
                    tone="danger"
                    onClick={() => setStatus(r.id, "removed")}
                  />
                </Stack>
              )}
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    )
  );
}
