// @ts-nocheck
import { SectionCard, EmptyState, Avatar, money, StatusChip, RowAction } from "../../data";
import { Person24Regular, Open24Regular, PersonProhibited24Regular, CheckmarkCircle24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";
import MiniStat from "../MiniStat";

export default function BuyersDirectoryPagePart2({ border, fg, filtered, setSelected, setStatus }) {
  return (
    <SectionCard noPadding>
      {filtered.length === 0 ? (
        <EmptyState
          icon={Person24Regular}
          title="No buyers match"
          subtitle="Try a different filter or search."
        />
      ) : (
        <Stack>
          {filtered.map((b) => (
            <Stack
              key={b.id}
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
                sx={{ flex: "1 1 34%", minWidth: 0 }}
              >
                <Avatar name={b.name} />
                <Stack sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                    noWrap
                  >
                    {b.name}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11.5, color: fg.tertiary }}
                    noWrap
                  >
                    {b.email}
                  </Typography>
                </Stack>
              </Stack>
    
              <Stack
                direction="row"
                gap={2.4}
                sx={{ flex: "1 1 36%" }}
                flexWrap="wrap"
              >
                <MiniStat label="Joined" value={b.joined} fg={fg} />
                <MiniStat label="Orders" value={b.orders} fg={fg} />
                <MiniStat
                  label="Total spent"
                  value={money(b.spent)}
                  fg={fg}
                />
              </Stack>
    
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
                sx={{ flex: "1 1 22%" }}
              >
                <StatusChip
                  status={
                    b.status === "active"
                      ? "approved"
                      : b.status === "flagged"
                        ? "flagged"
                        : "rejected"
                  }
                  size="sm"
                />
                <Stack direction="row" gap={0.6}>
                  <RowAction
                    icon={Open24Regular}
                    label="View"
                    onClick={() => setSelected(b)}
                  />
                  {b.status !== "banned" ? (
                    <RowAction
                      icon={PersonProhibited24Regular}
                      label="Ban"
                      tone="danger"
                      onClick={() => setStatus(b.id, "banned")}
                    />
                  ) : (
                    <RowAction
                      icon={CheckmarkCircle24Regular}
                      label="Unban"
                      tone="primary"
                      onClick={() => setStatus(b.id, "active")}
                    />
                  )}
                </Stack>
              </Stack>
            </Stack>
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}
