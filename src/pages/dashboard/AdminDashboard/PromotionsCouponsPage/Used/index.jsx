// @ts-nocheck
import { SectionCard, EmptyState, ProgressBar, StatusChip, RowAction } from "../../data";
import { Tag24Regular, Copy24Regular, PauseCircle24Regular, PlayCircle24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";

export default function Used({ fg, filtered, tab, toggleStatus }) {
  return (
    filtered.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Tag24Regular}
          title={`No ${tab} coupons`}
          subtitle="Create a coupon to see it here."
        />
      </SectionCard>
    ) : (
      <Stack gap={1.4}>
        {filtered.map((c) => (
          <SectionCard key={c.id}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "stretch", md: "center" }}
              gap={1.6}
            >
              <Stack sx={{ flex: "1 1 24%", minWidth: 0 }}>
                <Stack direction="row" alignItems="center" gap={0.8}>
                  <Typography
                    sx={{
                      fontFamily: typefaces.primary,
                      fontWeight: 800,
                      fontSize: 14,
                      color: fg.primary,
                      letterSpacing: 0.5,
                    }}
                  >
                    {c.code}
                  </Typography>
                  <Copy24Regular
                    style={{
                      fontSize: 13,
                      color: fg.tertiary,
                      cursor: "pointer",
                    }}
                  />
                </Stack>
                <Typography
                  sx={{ fontSize: 11.5, color: fg.tertiary, mt: 0.2 }}
                >
                  {c.type} · {c.cap}
                </Typography>
              </Stack>
    
              <Stack sx={{ flex: "1 1 30%" }} gap={0.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                    {c.used.toLocaleString()} / {c.limit.toLocaleString()}{" "}
                    used
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                    Expires {c.expires}
                  </Typography>
                </Stack>
                <ProgressBar
                  value={c.used}
                  max={c.limit}
                  accent={c.used >= c.limit ? palette.danger : undefined}
                />
              </Stack>
    
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
                sx={{ flex: "1 1 20%" }}
              >
                <StatusChip
                  status={
                    c.status === "live"
                      ? "approved"
                      : c.status === "scheduled"
                        ? "in_review"
                        : "cancelled"
                  }
                  size="sm"
                />
                {c.status !== "expired" && (
                  <RowAction
                    icon={
                      c.status === "live"
                        ? PauseCircle24Regular
                        : PlayCircle24Regular
                    }
                    label={c.status === "live" ? "Pause" : "Activate"}
                    tone={c.status === "live" ? "danger" : "primary"}
                    onClick={() => toggleStatus(c.id)}
                  />
                )}
              </Stack>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    )
  );
}
