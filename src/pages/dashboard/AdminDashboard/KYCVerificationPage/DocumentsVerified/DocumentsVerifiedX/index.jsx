// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";
import { SectionCard, Avatar, ProgressBar, RowAction } from "../../../data";
import { palette, radiusTokens } from "@/lib/theme";
import { CheckmarkCircle24Filled, DismissCircle24Filled, Clock24Regular, DismissCircle24Regular, CheckmarkCircle24Regular } from "@fluentui/react-icons";

export default function DocumentsVerifiedX({ border, fg, filtered, setDocStatus }) {
  return (
    <Stack gap={1.4}>
      {filtered.map((a) => {
        const verifiedCount = a.docs.filter(
          (d) => d.status === "verified",
        ).length;
        return (
          <SectionCard key={a.id}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              gap={1.8}
              alignItems={{ xs: "stretch", md: "flex-start" }}
            >
              <Stack
                direction="row"
                alignItems="center"
                gap={1.2}
                sx={{ flex: { md: "0 0 220px" }, minWidth: 0 }}
              >
                <Avatar name={a.name} />
                <Stack sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                    noWrap
                  >
                    {a.name}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11.5, color: fg.tertiary }}
                    noWrap
                  >
                    {a.owner}
                  </Typography>
                  <Box sx={{ mt: 0.6, width: 120 }}>
                    <ProgressBar
                      value={verifiedCount}
                      max={a.docs.length}
                      accent={
                        a.status === "rejected" ? palette.danger : undefined
                      }
                    />
                  </Box>
                  <Typography
                    sx={{ fontSize: 10.5, color: fg.tertiary, mt: 0.3 }}
                  >
                    {verifiedCount}/{a.docs.length} documents verified
                  </Typography>
                </Stack>
              </Stack>
    
              <Stack sx={{ flexGrow: 1 }} gap={0.9}>
                {a.docs.map((d) => (
                  <Stack
                    key={d.type}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1}
                    sx={{
                      border: `1px solid ${border.primary}`,
                      borderRadius: radiusTokens.sm ?? 8,
                      px: 1.4,
                      py: 0.9,
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      gap={0.9}
                      sx={{ minWidth: 0 }}
                    >
                      {d.status === "verified" ? (
                        <CheckmarkCircle24Filled
                          style={{
                            fontSize: 16,
                            color: palette.success,
                            flexShrink: 0,
                          }}
                        />
                      ) : d.status === "rejected" ? (
                        <DismissCircle24Filled
                          style={{
                            fontSize: 16,
                            color: palette.danger,
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <Clock24Regular
                          style={{
                            fontSize: 16,
                            color: palette.warning,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <Typography
                        sx={{ fontSize: 12.5, color: fg.primary }}
                        noWrap
                      >
                        {d.type}
                      </Typography>
                    </Stack>
                    {d.status === "pending" && (
                      <Stack
                        direction="row"
                        gap={0.6}
                        sx={{ flexShrink: 0 }}
                      >
                        <RowAction
                          icon={DismissCircle24Regular}
                          label="Reject"
                          tone="danger"
                          onClick={() =>
                            setDocStatus(a.id, d.type, "rejected")
                          }
                        />
                        <RowAction
                          icon={CheckmarkCircle24Regular}
                          label="Verify"
                          tone="primary"
                          onClick={() =>
                            setDocStatus(a.id, d.type, "verified")
                          }
                        />
                      </Stack>
                    )}
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </SectionCard>
        );
      })}
    </Stack>
  );
}
