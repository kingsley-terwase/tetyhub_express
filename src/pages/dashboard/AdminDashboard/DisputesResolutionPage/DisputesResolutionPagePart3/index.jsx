// @ts-nocheck
import { SectionCard, EmptyState, StatusChip, money, RowAction } from "../../data";
import { Warning24Regular, Open24Regular } from "@fluentui/react-icons";
import { Stack, Typography } from "@mui/material";

export default function DisputesResolutionPagePart3({ border, fg, filtered, setSelected, statusChipKey, tab }) {
  return (
    filtered.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Warning24Regular}
          title={`No ${tab} disputes`}
          subtitle="Nothing needs your attention in this view."
        />
      </SectionCard>
    ) : (
      <SectionCard noPadding>
        <Stack>
          {filtered.map((d, i) => (
            <Stack
              key={d.id}
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "stretch", md: "center" }}
              gap={1.4}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.6,
                borderTop: i === 0 ? "none" : `1px solid ${border.primary}`,
              }}
            >
              <Stack sx={{ flex: "1 1 26%", minWidth: 0 }}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                  >
                    {d.order}
                  </Typography>
                  <StatusChip status={statusChipKey(d.status)} size="sm" />
                </Stack>
                <Typography
                  sx={{ fontSize: 12, color: fg.tertiary, mt: 0.3 }}
                >
                  {d.buyer} vs {d.seller}
                </Typography>
              </Stack>
    
              <Typography
                sx={{ fontSize: 12.5, color: fg.secondary, flex: "1 1 30%" }}
              >
                {d.reason}
              </Typography>
    
              <Stack sx={{ flex: "1 1 16%" }}>
                <Typography
                  sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
                >
                  {money(d.amount)}
                </Typography>
                <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                  {d.opened}
                </Typography>
              </Stack>
    
              <Stack
                direction="row"
                justifyContent={{ xs: "flex-start", md: "flex-end" }}
                sx={{ flex: "1 1 auto" }}
              >
                <RowAction
                  icon={Open24Regular}
                  label="View & resolve"
                  onClick={() => setSelected(d)}
                />
              </Stack>
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    )
  );
}
