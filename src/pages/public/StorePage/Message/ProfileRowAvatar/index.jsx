// @ts-nocheck
import { Stack, Box, Typography, Button } from "@mui/material";
import { STORE } from "../../data";
import { typefaces, palette, radiusTokens } from "@/lib/theme";
import { ShieldCheckmark24Filled, ChatMultiple24Regular, PersonAdd24Regular } from "@fluentui/react-icons";

export default function ProfileRowAvatar({ bg, border, fg, following, main, setFollowing, setMessageOpen }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      alignItems={{ xs: "flex-start", sm: "flex-end" }}
      justifyContent="space-between"
      gap={2}
      sx={{ mt: "28px", mb: 3 }}
    >
      <Stack direction="row" alignItems="flex-end" gap={2}>
        <Box
          component="img"
          src={STORE.avatar}
          alt={STORE.name}
          sx={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            objectFit: "cover",
            border: `4px solid ${bg.primary}`,
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
          }}
        />
        <Stack gap={0.3} sx={{ pb: 0.5 }}>
          <Stack direction="row" alignItems="center" gap={0.6}>
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 20,
                fontWeight: 800,
                color: fg.primary,
              }}
            >
              {STORE.name}
            </Typography>
            {STORE.verified && (
              <ShieldCheckmark24Filled
                style={{ fontSize: 18, color: palette.success }}
              />
            )}
          </Stack>
          <Typography
            sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.tertiary }}
          >
            {STORE.category}
          </Typography>
        </Stack>
      </Stack>
    
      <Stack direction="row" gap={1.2}>
        <Button
          onClick={() => setMessageOpen(true)}
          startIcon={<ChatMultiple24Regular style={{ fontSize: 16 }} />}
          sx={{
            textTransform: "none",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            fontSize: 13,
            borderRadius: radiusTokens.md,
            border: `1px solid ${border.primary}`,
            color: fg.primary,
          }}
        >
          Message
        </Button>
        <Button
          onClick={() => setFollowing((f) => !f)}
          startIcon={<PersonAdd24Regular style={{ fontSize: 16 }} />}
          sx={{
            textTransform: "none",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            fontSize: 13,
            borderRadius: radiusTokens.md,
            backgroundColor: following ? bg.secondary : main.primary,
            color: following ? fg.primary : "#fff",
            border: following ? `1px solid ${border.primary}` : "none",
            "&:hover": {
              backgroundColor: following ? bg.secondary : main.primary,
              opacity: 0.9,
            },
          }}
        >
          {following ? "Following" : "Follow"}
        </Button>
      </Stack>
    </Stack>
  );
}
