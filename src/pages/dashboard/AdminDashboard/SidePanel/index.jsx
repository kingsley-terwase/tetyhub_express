// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Drawer, Stack, Typography, Box } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { Dismiss24Regular } from "@fluentui/react-icons";

// ---------------------------------------------------------------------
// Slide-over detail panel — the "View" action on any list/table row
// (sellers, buyers, disputes, tickets, etc) should open one of these
// instead of navigating away. One consistent pattern across the admin.
// ---------------------------------------------------------------------
export function SidePanel({
  open,
  onClose,
  title,
  subtitle,
  avatar,
  children,
  footer,
  width = 460,
}) {
  const { fg, border, bg } = useColor();
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: width },
          backgroundColor: bg.primary,
          borderLeft: `1px solid ${border.primary}`,
        },
      }}
    >
      <Stack sx={{ height: "100%" }}>
        <Stack
          direction="row"
          alignItems="flex-start"
          justifyContent="space-between"
          gap={1.2}
          sx={{
            p: { xs: 1.75, sm: 2.4 },
            borderBottom: `1px solid ${border.primary}`,
            flexShrink: 0,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            gap={1.2}
            sx={{ minWidth: 0 }}
          >
            {avatar}
            <Stack gap={0.2} sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontWeight: 800,
                  fontSize: 15.5,
                  color: fg.primary,
                }}
                noWrap
              >
                {title}
              </Typography>
              {subtitle && (
                <Typography sx={{ fontSize: 12, color: fg.tertiary }} noWrap>
                  {subtitle}
                </Typography>
              )}
            </Stack>
          </Stack>
          <Box
            onClick={onClose}
            sx={{
              cursor: "pointer",
              color: fg.tertiary,
              flexShrink: 0,
              p: 0.6,
              "&:hover": { color: fg.primary },
            }}
          >
            <Dismiss24Regular style={{ fontSize: 18 }} />
          </Box>
        </Stack>

        <Box sx={{ flexGrow: 1, overflowY: "auto", p: { xs: 1.75, sm: 2.4 } }}>
          {children}
        </Box>

        {footer && (
          <Box
            sx={{
              p: { xs: 1.75, sm: 2.4 },
              borderTop: `1px solid ${border.primary}`,
              flexShrink: 0,
            }}
          >
            {footer}
          </Box>
        )}
      </Stack>
    </Drawer>
  );
}

export default SidePanel;
