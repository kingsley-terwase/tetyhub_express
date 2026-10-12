// @ts-nocheck
import { Stack, Box, Typography, TextField, Button } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { Send24Filled } from "@fluentui/react-icons";

export default function Name({ border, fg, form, handleSubmit, inputSx, main, update }) {
  return (
    <Stack gap={2.5}>
      <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12,
              fontWeight: 700,
              color: fg.secondary,
              mb: 0.6,
            }}
          >
            NAME
          </Typography>
          <TextField
            fullWidth
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            sx={inputSx}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12,
              fontWeight: 700,
              color: fg.secondary,
              mb: 0.6,
            }}
          >
            EMAIL
          </Typography>
          <TextField
            fullWidth
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            sx={inputSx}
          />
        </Box>
      </Stack>
    
      <Box>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 12,
            fontWeight: 700,
            color: fg.secondary,
            mb: 0.6,
          }}
        >
          SUBJECT
        </Typography>
        <TextField
          fullWidth
          value={form.subject}
          onChange={update("subject")}
          placeholder="What's this about?"
          sx={inputSx}
        />
      </Box>
    
      <Box>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 12,
            fontWeight: 700,
            color: fg.secondary,
            mb: 0.6,
          }}
        >
          MESSAGE
        </Typography>
        <TextField
          fullWidth
          multiline
          minRows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us more..."
          sx={inputSx}
        />
      </Box>
    
      <Button
        onClick={handleSubmit}
        disabled={!form.name || !form.email || !form.message}
        endIcon={<Send24Filled style={{ fontSize: 16 }} />}
        sx={{
          position: "relative",
          overflow: "hidden",
          textTransform: "none",
          fontFamily: typefaces.primary,
          fontWeight: 700,
          borderRadius: radiusTokens.md,
          backgroundColor: main.primary,
          color: "#fff",
          py: 1.2,
          "&:hover": { backgroundColor: main.primary, opacity: 0.9 },
          "&.Mui-disabled": {
            backgroundColor: border.primary,
            color: fg.tertiary,
          },
          "&:hover::after": { left: "130%" },
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "-60%",
            width: "40%",
            height: "100%",
            background:
              "linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent)",
            transform: "skewX(-20deg)",
            transition: "left 0.6s ease",
          },
        }}
      >
        Send Message
      </Button>
    </Stack>
  );
}
