// @ts-nocheck
import { SectionCard, EmptyState, Avatar, money, StatusChip, RowAction } from "../../data";
import { StoreMicrosoft24Regular, Star24Filled, Open24Regular, PauseCircle24Regular, PlayCircle24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";
import MiniStat from "../MiniStat";
import { palette } from "@/lib/theme";

export default function Since({ border, fg, filtered, setSelected, toggleStatus }) {
  return (
    <SectionCard noPadding>
      {filtered.length === 0 ? (
        <EmptyState
          icon={StoreMicrosoft24Regular}
          title="No sellers match"
          subtitle="Try a different filter or search."
        />
      ) : (
        <Stack>
          {filtered.map((s) => (
            <Stack
              key={s.id}
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "stretch", md: "center" }}
              gap={{ xs: 1.2, md: 1.6 }}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.6,
                borderBottom: `1px solid ${border.primary}`,
                "&:last-of-type": { borderBottom: "none" },
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                gap={1.2}
                sx={{ flex: "1 1 30%", minWidth: 0 }}
              >
                <Avatar name={s.name} />
                <Stack sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                    noWrap
                  >
                    {s.name}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11.5, color: fg.tertiary }}
                    noWrap
                  >
                    {s.category} · since {s.joined}
                  </Typography>
                </Stack>
              </Stack>
    
              <Stack
                direction="row"
                gap={2.4}
                sx={{ flex: "1 1 40%" }}
                flexWrap="wrap"
              >
                <MiniStat label="Orders" value={s.orders} fg={fg} />
                <MiniStat label="Revenue" value={money(s.revenue)} fg={fg} />
                <Stack sx={{ minWidth: 60 }}>
                  <Typography sx={{ fontSize: 10.5, color: fg.tertiary }}>
                    Rating
                  </Typography>
                  <Stack direction="row" alignItems="center" gap={0.3}>
                    <Star24Filled
                      style={{ fontSize: 12, color: palette.warning }}
                    />
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {s.rating}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
    
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
                sx={{ flex: "1 1 25%" }}
              >
                <StatusChip status={s.status} size="sm" />
                <Stack direction="row" gap={0.6}>
                  <RowAction
                    icon={Open24Regular}
                    label="View"
                    onClick={() => setSelected(s)}
                  />
                  <RowAction
                    icon={
                      s.status === "live"
                        ? PauseCircle24Regular
                        : PlayCircle24Regular
                    }
                    label={s.status === "live" ? "Suspend" : "Reinstate"}
                    tone={s.status === "live" ? "danger" : "primary"}
                    onClick={() => toggleStatus(s.id)}
                  />
                </Stack>
              </Stack>
            </Stack>
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}
