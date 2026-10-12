import { Stack, Avatar, Box, Typography } from "@mui/material";
import { MailRegular, GlobeRegular } from "@fluentui/react-icons";

export default function CustomerCardPart1({ c, fg }) {
  return (
    <Stack direction="row" alignItems="center" gap={1.5} mb={1.5}>
      <Avatar
        sx={{
          width: 44,
          height: 44,
          bgcolor: c.avatarColor,
          fontWeight: 700,
          fontSize: 15,
        }}
      >
        {c.initials ?? c.name?.slice(0, 2).toUpperCase()}
      </Avatar>
      <Box flex={1} minWidth={0}>
        <Typography fontWeight={700} fontSize={14} noWrap>
          {c.name}
        </Typography>
        <Stack direction="row" alignItems="center" gap={0.5}>
          <MailRegular fontSize={11} color={fg.tertiary} />
          <Typography variant="caption" color={fg.tertiary} noWrap>
            {c.email}
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" gap={0.5}>
          <GlobeRegular fontSize={11} color={fg.tertiary} />
          <Typography variant="caption" color={fg.tertiary}>
            IP: {c.ip}
          </Typography>
        </Stack>
      </Box>
    </Stack>
  );
}
