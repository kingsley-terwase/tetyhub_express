// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, radiusTokens, typefaces, palette } from "@/lib/theme";
import { NAV_SECTIONS } from "../../data";
import { useAuthStore } from "@/store/auth";
import { fullName, initialsOf } from "@/lib/format";
import { SignOut24Regular } from "@fluentui/react-icons";
export default function DesktopSidebar({ activeSection, bg, border, fg, handleLogout, main, setActiveSection }) {
  const user = useAuthStore((s) => s.user);
  return (
    <Box sx={{ display: { xs: "none", md: "block" } }}>
      <Box sx={{ position: "sticky", top: spacingTokens.lg }}>
        <Stack
          direction="row"
          alignItems="center"
          gap={1.2}
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.md,
            p: 1.6,
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              backgroundColor: main.primary,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: typefaces.primary,
              fontWeight: 700,
              fontSize: 17,
              flexShrink: 0,
            }}
          >
            {user?.avatar ? <Box component="img" src={user.avatar} alt="" sx={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} /> : initialsOf(user)}
          </Box>
          <Stack sx={{ minWidth: 0 }}>
            <Typography
              noWrap
              sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
            >
              {fullName(user)}
            </Typography>
            <Typography noWrap sx={{ fontSize: 11.5, color: fg.tertiary }}>
              {user?.email}
            </Typography>
          </Stack>
        </Stack>
    
        {NAV_SECTIONS.map((group) => (
          <Box key={group.group} sx={{ mb: 2 }}>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                color: fg.tertiary,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                px: 1,
                mb: 0.6,
              }}
            >
              {group.group}
            </Typography>
            <Stack gap={0.2}>
              {group.items.map((item) => {
                const active = activeSection === item.key;
                const Icon = item.icon;
                return (
                  <Stack
                    key={item.key}
                    direction="row"
                    alignItems="center"
                    gap={1}
                    onClick={() => setActiveSection(item.key)}
                    sx={{
                      px: 1.2,
                      py: 1,
                      borderRadius: radiusTokens.sm ?? 8,
                      cursor: "pointer",
                      backgroundColor: active
                        ? `${main.primary}12`
                        : "transparent",
                      "&:hover": {
                        backgroundColor: active
                          ? `${main.primary}12`
                          : bg.secondary,
                      },
                    }}
                  >
                    <Icon
                      style={{
                        fontSize: 17,
                        color: item.danger
                          ? palette.danger
                          : active
                            ? main.primary
                            : fg.secondary,
                      }}
                    />
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: active ? 700 : 500,
                        color: item.danger
                          ? palette.danger
                          : active
                            ? main.primary
                            : fg.primary,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Stack>
                );
              })}
            </Stack>
          </Box>
        ))}
    
        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          onClick={handleLogout}
          sx={{
            px: 1.2,
            py: 1,
            mt: 1,
            borderTop: `1px solid ${border.primary}`,
            pt: 1.6,
            cursor: "pointer",
          }}
        >
          <SignOut24Regular style={{ fontSize: 17, color: fg.secondary }} />
          <Typography
            sx={{ fontSize: 13, fontWeight: 600, color: fg.secondary }}
          >
            Logout
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}
