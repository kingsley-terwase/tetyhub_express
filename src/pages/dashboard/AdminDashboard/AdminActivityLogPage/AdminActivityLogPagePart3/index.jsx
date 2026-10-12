// @ts-nocheck
import { SectionCard, EmptyState, Avatar } from "../../data";
import { History24Regular } from "@fluentui/react-icons";
import { Stack, Box, Typography } from "@mui/material";
import { ICONS } from "../data";

export default function AdminActivityLogPagePart3({ border, fg, filtered }) {
  return (
    <SectionCard>
      {filtered.length === 0 ? (
        <EmptyState
          icon={History24Regular}
          title="No matching actions"
          subtitle="Try a different filter or search term."
        />
      ) : (
        <Stack>
          {filtered.map((l, i) => {
            const meta = ICONS[l.type];
            const Icon = meta.icon;
            return (
              <Stack
                key={l.id}
                direction="row"
                gap={1.4}
                alignItems="flex-start"
              >
                <Stack alignItems="center" sx={{ pt: 0.2 }}>
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      backgroundColor: `${meta.color}18`,
                      color: meta.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon style={{ fontSize: 14 }} />
                  </Box>
                  {i < filtered.length - 1 && (
                    <Box
                      sx={{
                        width: "1px",
                        flexGrow: 1,
                        minHeight: 28,
                        backgroundColor: border.primary,
                        my: 0.4,
                      }}
                    />
                  )}
                </Stack>
                <Stack sx={{ pb: 2.2, minWidth: 0, flexGrow: 1 }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    gap={0.8}
                    flexWrap="wrap"
                  >
                    <Avatar name={l.admin} size={20} />
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {l.admin}
                    </Typography>
                    <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                      {l.action}
                    </Typography>
                  </Stack>
                  <Typography
                    sx={{ fontSize: 12, color: fg.tertiary, mt: 0.3 }}
                  >
                    {l.target}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 11, color: fg.tertiary, mt: 0.2 }}
                  >
                    {l.time}
                  </Typography>
                </Stack>
              </Stack>
            );
          })}
        </Stack>
      )}
    </SectionCard>
  );
}
