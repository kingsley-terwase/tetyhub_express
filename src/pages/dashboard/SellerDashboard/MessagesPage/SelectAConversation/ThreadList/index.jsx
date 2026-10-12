// @ts-nocheck
import { Stack, InputBase, Typography, Box } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { Avatar } from "../../../SellerUi";

export default function ThreadList({ activeId, border, fg, main, setActiveId, threads }) {
  return (
    <Stack
      sx={{
        borderRight: { md: `1px solid ${border.primary}` },
        display: { xs: activeId ? "none" : "flex", md: "flex" },
        minHeight: 0,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{ p: 1.6, borderBottom: `1px solid ${border.primary}` }}
      >
        <Search24Regular style={{ fontSize: 15, color: fg.tertiary }} />
        <InputBase
          placeholder="Search conversations..."
          sx={{ fontSize: 13, color: fg.primary, flexGrow: 1 }}
        />
      </Stack>
      <Stack sx={{ overflowY: "auto" }}>
        {threads.map((t) => (
          <Stack
            key={t.id}
            direction="row"
            gap={1.1}
            onClick={() => setActiveId(t.id)}
            sx={{
              p: 1.6,
              cursor: "pointer",
              borderBottom: `1px solid ${border.primary}`,
              backgroundColor:
                t.id === activeId ? `${main.primary}0d` : "transparent",
              minWidth: 0,
            }}
          >
            <Avatar name={t.name} size={38} />
            <Stack sx={{ minWidth: 0, flexGrow: 1 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography
                  noWrap
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                >
                  {t.name}
                </Typography>
                <Typography
                  sx={{ fontSize: 10.5, color: fg.tertiary, flexShrink: 0 }}
                >
                  {t.time}
                </Typography>
              </Stack>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography
                  noWrap
                  sx={{
                    fontSize: 12,
                    color: fg.tertiary,
                    flexGrow: 1,
                    minWidth: 0,
                  }}
                >
                  {t.preview}
                </Typography>
                {t.unread > 0 && (
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      backgroundColor: main.primary,
                      color: "#fff",
                      fontSize: 10.5,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {t.unread}
                  </Box>
                )}
              </Stack>
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
