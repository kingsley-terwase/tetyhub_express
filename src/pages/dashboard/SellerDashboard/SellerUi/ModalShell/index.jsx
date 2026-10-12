// @ts-nocheck
import { Dialog, Stack, Typography, IconButton, Box } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Dismiss24Regular } from "@fluentui/react-icons";

// Modal shell: full-screen sheet on mobile, centered card on desktop.
export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  bg,
  fg,
  border,
  maxWidth = 480,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: bg.primary,
          backgroundImage: "none",
          borderRadius: { xs: 0, sm: radiusTokens.md },
          m: { xs: 0, sm: 2 },
          width: { xs: "100%", sm: `min(${maxWidth}px, 92vw)` },
          maxWidth: "none",
          height: { xs: "100%", sm: "auto" },
          maxHeight: { xs: "100%", sm: "88vh" },
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
        sx={{
          p: { xs: 2, sm: 2.6 },
          borderBottom: `1px solid ${border.primary}`,
        }}
      >
        <Stack gap={0.3} sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 16.5,
              fontWeight: 800,
              color: fg.primary,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
              {subtitle}
            </Typography>
          )}
        </Stack>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: fg.secondary, flexShrink: 0 }}
        >
          <Dismiss24Regular style={{ fontSize: 18 }} />
        </IconButton>
      </Stack>
      <Box sx={{ p: { xs: 2, sm: 2.6 }, overflowY: "auto", flexGrow: 1 }}>
        {children}
      </Box>
      {footer && (
        <Stack
          direction="row"
          gap={1.2}
          sx={{
            p: { xs: 2, sm: 2.6 },
            borderTop: `1px solid ${border.primary}`,
          }}
        >
          {footer}
        </Stack>
      )}
    </Dialog>
  );
}

export default ModalShell;
