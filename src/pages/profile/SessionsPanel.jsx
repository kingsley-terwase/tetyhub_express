import { Box, Stack, Typography } from "@mui/material";
import { Laptop24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useRevokeSession, useUserSessions } from "@/Hooks/account";
import { useColor } from "@/contexts/color";
import { formatDateTime } from "@/lib/format";

/** Where you're signed in. GET /auth/user/sessions · POST /auth/sessions/revoke/:id (user object is never rendered). */
export default function SessionsPanel() {
  const { fg, border } = useColor();
  const { data, loading, error } = useUserSessions();
  const { run, busy } = useRevokeSession();
  const list = Array.isArray(data) ? data : [];
  return (
    <Panel title="Signed-in devices" subtitle="Sign out of any device you don't recognise.">
      {loading ? <PanelSkeleton height={140} /> : error ? <Typography sx={{ color: fg.secondary }}>{error}</Typography>
        : !list.length ? <EmptyState icon={Laptop24Regular} title="No other active sessions" body="You're only signed in here." />
        : (
          <Stack gap={1.5}>
            {list.map((s, i) => (
              <Stack key={s.sessionId} direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ p: 1.75, borderRadius: 2, border: `1px solid ${border.primary}` }}>
                <Stack direction="row" gap={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                  <Laptop24Regular style={{ fontSize: 24 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" gap={1} alignItems="center"><Typography noWrap sx={{ fontWeight: 600, fontSize: 14 }}>{s.userAgent ?? s.device ?? `Session ${i + 1}`}</Typography>{i === 0 && <Pill tone="success">Latest</Pill>}</Stack>
                    <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{[s.ip ?? s.ipAddress, s.createdAt && `Started ${formatDateTime(s.createdAt)}`, s.expiresAt && `Expires ${formatDateTime(s.expiresAt)}`].filter(Boolean).join(" · ")}</Typography>
                  </Box>
                </Stack>
                <ActionButton size="sm" variant="danger" disabled={busy} onClick={() => run(s.sessionId)}>Sign out</ActionButton>
              </Stack>
            ))}
          </Stack>
        )}
    </Panel>
  );
}
