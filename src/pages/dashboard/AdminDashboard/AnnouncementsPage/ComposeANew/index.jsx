// @ts-nocheck
import { SectionCard } from "../../data";
import { Typography, Stack, Box, InputBase } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { AUDIENCES } from "../data";
import { Send24Regular } from "@fluentui/react-icons";

export default function ComposeANew({ audience, border, fg, main, message, setAudience, setMessage, setTitle, title }) {
  return (
    <SectionCard sx={{ mb: 2.4 }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontWeight: 800,
          fontSize: 14,
          color: fg.primary,
          mb: 1.8,
        }}
      >
        Compose a new announcement
      </Typography>
    
      <Typography
        sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary, mb: 0.8 }}
      >
        Send to
      </Typography>
      <Stack direction="row" gap={0.8} sx={{ mb: 1.8 }} flexWrap="wrap">
        {AUDIENCES.map((a) => {
          const active = a.key === audience;
          return (
            <Box
              key={a.key}
              onClick={() => setAudience(a.key)}
              sx={{
                px: 1.6,
                py: 0.8,
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
                border: `1px solid ${active ? main.primary : border.primary}`,
                backgroundColor: active ? `${main.primary}14` : "transparent",
                color: active ? main.primary : fg.secondary,
              }}
            >
              {a.label}
            </Box>
          );
        })}
      </Stack>
    
      <Stack gap={1.4}>
        <Box
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.4,
            py: 1,
          }}
        >
          <InputBase
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Announcement title"
            sx={{
              fontSize: 16,
              width: "100%",
              color: fg.primary,
              "& input": { fontSize: 16 },
            }}
          />
        </Box>
        <Box
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.4,
            py: 1.2,
          }}
        >
          <InputBase
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write the announcement message..."
            multiline
            minRows={3}
            sx={{ fontSize: 13, width: "100%", color: fg.primary }}
          />
        </Box>
      </Stack>
    
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="flex-end"
        gap={1}
        sx={{ mt: 1.8 }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          gap={0.7}
          sx={{
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.sm ?? 8,
            px: 2,
            py: 1.1,
            cursor: "pointer",
          }}
        >
          <Send24Regular style={{ fontSize: 15 }} />
          <Typography
            sx={{ fontSize: 12.5, fontWeight: 700, fontFamily: typefaces.primary }}
          >
            Send announcement
          </Typography>
        </Stack>
      </Stack>
    </SectionCard>
  );
}
