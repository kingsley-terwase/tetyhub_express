// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { Chat24Regular } from "@fluentui/react-icons";

export default function QuestionsAboutThis({ border, fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1}
      sx={{
        borderLeft: { xs: "none", sm: `1px solid ${border.primary}` },
        pl: { xs: 0, sm: 2 },
        ml: { xs: 0, sm: 1 },
      }}
    >
      <Box>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 11.5, color: fg.tertiary }}
        >
          Questions about this product?
        </Typography>
        <Stack
          direction="row"
          alignItems="center"
          gap={0.5}
          sx={{ cursor: "pointer", color: main.primary }}
        >
          <Chat24Regular style={{ fontSize: 15 }} />
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              fontWeight: 700,
              color: main.primary,
            }}
          >
            Chat
          </Typography>
        </Stack>
      </Box>
    </Stack>
  );
}
