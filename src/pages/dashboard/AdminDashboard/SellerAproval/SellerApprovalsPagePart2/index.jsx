// @ts-nocheck
import { SectionCard, EmptyState, StatusChip } from "../../data";
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { StoreMicrosoft24Regular, Mail24Regular, Location24Regular, Calendar24Regular, DocumentText24Regular, Eye24Regular, DismissCircle24Regular, CheckmarkCircle24Regular } from "@fluentui/react-icons";
import MetaItem from "../MetaItem";
import ActionButton from "../ActionButton";

export default function SellerApprovalsPagePart2({ border, fg, filtered, main, setStatus, tab }) {
  return (
    filtered.length === 0 ? (
      <SectionCard>
        <EmptyState
          icon={Storefront24Regular}
          title={`No ${tab} applications`}
          subtitle={
            tab === "pending"
              ? "New seller applications will show up here for review."
              : "Nothing to show in this view yet."
          }
        />
      </SectionCard>
    ) : (
      <Stack gap={1.4}>
        {filtered.map((a) => (
          <SectionCard key={a.id}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              gap={{ xs: 1.6, md: 2 }}
              alignItems={{ xs: "stretch", md: "center" }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: radiusTokens.sm ?? 8,
                  backgroundColor: `${main.primary}16`,
                  color: main.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <StoreMicrosoft24Regular style={{ fontSize: 20 }} />
              </Box>
    
              <Stack sx={{ flexGrow: 1, minWidth: 0 }} gap={0.5}>
                <Stack
                  direction="row"
                  alignItems="center"
                  gap={1}
                  flexWrap="wrap"
                >
                  <Typography
                    sx={{
                      fontSize: 14.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                  >
                    {a.business}
                  </Typography>
                  <StatusChip status={a.status} size="sm" />
                </Stack>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {a.owner} · {a.category}
                </Typography>
                <Stack
                  direction="row"
                  flexWrap="wrap"
                  gap={{ xs: 1.2, sm: 2 }}
                  sx={{ mt: 0.4 }}
                >
                  <MetaItem icon={Mail24Regular} text={a.email} fg={fg} />
                  <MetaItem icon={Location24Regular} text={a.city} fg={fg} />
                  <MetaItem
                    icon={Calendar24Regular}
                    text={`Applied ${a.applied}`}
                    fg={fg}
                  />
                  <MetaItem
                    icon={DocumentText24Regular}
                    text={`${a.docs} documents`}
                    fg={fg}
                  />
                </Stack>
              </Stack>
    
              <Stack
                direction="row"
                gap={0.8}
                sx={{ flexShrink: 0, width: { xs: "100%", md: "auto" } }}
              >
                <ActionButton
                  icon={Eye24Regular}
                  label="View"
                  variant="ghost"
                  border={border}
                  fg={fg}
                />
                {a.status === "pending" && (
                  <>
                    <ActionButton
                      icon={DismissCircle24Regular}
                      label="Reject"
                      variant="danger"
                      onClick={() => setStatus(a.id, "rejected")}
                      border={border}
                      fg={fg}
                    />
                    <ActionButton
                      icon={CheckmarkCircle24Regular}
                      label="Approve"
                      variant="primary"
                      onClick={() => setStatus(a.id, "approved")}
                      main={main}
                    />
                  </>
                )}
              </Stack>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    )
  );
}
