// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { ChevronRight24Regular } from "@fluentui/react-icons";

function QueuePanel({
  icon: Icon,
  title,
  count,
  viewAllHref,
  navigate,
  children,
  fg,
  border,
  main,
}) {
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ px: { xs: 1.75, sm: 2.4 }, py: 1.6 }}
      >
        <Stack direction="row" alignItems="center" gap={1}>
          <Icon style={{ fontSize: 17, color: fg.secondary }} />
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 13.5,
              color: fg.primary,
            }}
          >
            {title}
          </Typography>
          <Box
            sx={{
              fontSize: 10.5,
              fontWeight: 700,
              borderRadius: 999,
              px: 0.8,
              minWidth: 18,
              textAlign: "center",
              backgroundColor: `${main.primary}18`,
              color: main.primary,
            }}
          >
            {count}
          </Box>
        </Stack>
        <Box
          onClick={() => navigate(viewAllHref)}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            color: fg.tertiary,
          }}
        >
          <ChevronRight24Regular style={{ fontSize: 16 }} />
        </Box>
      </Stack>
      {count === 0 ? (
        <Box
          sx={{
            px: { xs: 1.75, sm: 2.4 },
            py: 2,
            borderTop: `1px solid ${border.primary}`,
          }}
        >
          <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
            All clear — nothing waiting.
          </Typography>
        </Box>
      ) : (
        children
      )}
    </Box>
  );
}

export default QueuePanel;
