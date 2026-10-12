// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Modal, Box, Stack, Typography, IconButton, TextField, Button } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Dismiss24Regular, Send24Filled } from "@fluentui/react-icons";
import { STORE } from "../data";

function MessageModal({ open, onClose }) {
  const { bg, fg, border, main } = useColor();
  const [message, setMessage] = useState("");

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90%",
          maxWidth: 420,
          backgroundColor: bg.primary,
          borderRadius: radiusTokens.lg,
          border: `1px solid ${border.primary}`,
          p: 3,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 16,
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            Message {STORE.name}
          </Typography>
          <IconButton size="small" onClick={onClose}>
            <Dismiss24Regular style={{ fontSize: 18, color: fg.secondary }} />
          </IconButton>
        </Stack>

        <TextField
          fullWidth
          multiline
          minRows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={`Hi ${STORE.name}, I'm interested in...`}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              fontFamily: typefaces.primary,
              fontSize: 14,
              color: fg.primary,
              "& fieldset": { borderColor: border.primary },
              "&:hover fieldset": { borderColor: main.primary },
              "&.Mui-focused fieldset": { borderColor: main.primary },
            },
          }}
        />

        <Button
          fullWidth
          disabled={!message.trim()}
          endIcon={<Send24Filled style={{ fontSize: 16 }} />}
          onClick={() => {
            // TODO: wire to real messaging API once one exists
            setMessage("");
            onClose();
          }}
          sx={{
            textTransform: "none",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            borderRadius: radiusTokens.md,
            backgroundColor: main.primary,
            color: "#fff",
            py: 1.1,
            "&:hover": { backgroundColor: main.primary, opacity: 0.9 },
            "&.Mui-disabled": {
              backgroundColor: border.primary,
              color: fg.tertiary,
            },
          }}
        >
          Send message
        </Button>
      </Box>
    </Modal>
  );
}

export default MessageModal;
