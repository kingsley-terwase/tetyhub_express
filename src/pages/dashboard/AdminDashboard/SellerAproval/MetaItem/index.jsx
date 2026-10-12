// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function MetaItem({ icon: Icon, text, fg }) {
  return (
    <Stack direction="row" alignItems="center" gap={0.5} sx={{ minWidth: 0 }}>
      <Icon style={{ fontSize: 13.5, color: fg.tertiary, flexShrink: 0 }} />
      <Typography sx={{ fontSize: 11.5, color: fg.tertiary }} noWrap>
        {text}
      </Typography>
    </Stack>
  );
}

export default MetaItem;
