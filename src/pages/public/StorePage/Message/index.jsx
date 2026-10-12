// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";
import { STORE } from "../data";

import MessagePart1 from "./MessagePart1";
import Tabs from "./Tabs";
import StatsRow from "./StatsRow";
import ProfileRowAvatar from "./ProfileRowAvatar";

export default function Message({ bg, border, fg, filtered, following, main, setFollowing, setMessageOpen, setTab, tab }) {
  return (
    <Box sx={{ px: { xs: spacingTokens.md, md: spacingTokens.xl } }}>
      {/* profile row — avatar pulled up with a negative margin so it overlaps the banner */}
      <ProfileRowAvatar bg={bg} border={border} fg={fg} following={following} main={main} setFollowing={setFollowing} setMessageOpen={setMessageOpen} />
    
      {/* stats row */}
      <StatsRow fg={fg} />
    
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 13.5,
          color: fg.secondary,
          lineHeight: 1.7,
          maxWidth: 640,
          mb: 4,
        }}
      >
        {STORE.bio}
      </Typography>
    
      {/* tabs */}
      <Tabs border={border} fg={fg} main={main} setTab={setTab} tab={tab} />
    
      <MessagePart1 border={border} fg={fg} filtered={filtered} tab={tab} />
    </Box>
  );
}
