// @ts-nocheck
import { Box, Stack, Checkbox, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { Flash20Filled } from "@fluentui/react-icons";
import { typefaces } from "@/lib/theme";

export default function TetyhubExpress({ border, fg, main }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel>TetyHub Express</SectionLabel>
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{ cursor: "pointer" }}
      >
        <Checkbox
          size="small"
          sx={{
            p: 0,
            color: border.primary,
            "&.Mui-checked": { color: main.primary },
          }}
        />
        <Flash20Filled style={{ fontSize: 15, color: main.primary }} />
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            fontWeight: 700,
            color: fg.primary,
          }}
        >
          EXPRESS
        </Typography>
      </Stack>
    </Box>
  );
}
