// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { fadeUp } from "../../../data";
import { Edit24Regular, Location24Regular, Calendar24Regular, Clock24Regular } from "@fluentui/react-icons";
import DetailRow from "../../../DetailRow";
import Field from "../../../Field";

export default function BookingDetails({ address, bg, border, cancelled, confirmReschedule, fg, main, newDate, newTime, rescheduled, schedule, setNewDate, setNewTime, setShowReschedule, showReschedule }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        animation: `${fadeUp} 0.35s ease-out 0.1s both`,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 1.8 }}
      >
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 15,
            fontWeight: 800,
            color: fg.primary,
          }}
        >
          Booking details
        </Typography>
        {!cancelled && (
          <Stack
            direction="row"
            alignItems="center"
            gap={0.4}
            onClick={() => setShowReschedule(!showReschedule)}
            sx={{ cursor: "pointer" }}
          >
            <Edit24Regular
              style={{ fontSize: 14, color: main.primary }}
            />
            <Typography
              sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: main.primary,
              }}
            >
              Reschedule
            </Typography>
          </Stack>
        )}
      </Stack>
    
      <Stack gap={1.2}>
        <DetailRow
          icon={Location24Regular}
          label="Address"
          value={address}
          fg={fg}
        />
        <DetailRow
          icon={Calendar24Regular}
          label="Date"
          value={rescheduled ? newDate : schedule.date}
          fg={fg}
        />
        <DetailRow
          icon={Clock24Regular}
          label="Time"
          value={rescheduled ? newTime : schedule.time}
          fg={fg}
        />
      </Stack>
    
      {showReschedule && (
        <Box
          sx={{
            mt: 2,
            p: 1.6,
            backgroundColor: bg.secondary,
            borderRadius: radiusTokens.sm ?? 8,
            animation: `${fadeUp} 0.25s ease-out both`,
          }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.2}>
            <Field
              label="New date"
              value={newDate}
              onChange={setNewDate}
              border={border}
              fg={fg}
            />
            <Field
              label="New time"
              value={newTime}
              onChange={setNewTime}
              border={border}
              fg={fg}
            />
          </Stack>
          <Stack direction="row" gap={1} sx={{ mt: 1.4 }}>
            <Box
              onClick={confirmReschedule}
              sx={{
                backgroundColor: main.primary,
                color: "#fff",
                borderRadius: radiusTokens.sm ?? 8,
                px: 2.2,
                py: 0.9,
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Confirm new time
            </Box>
            <Box
              onClick={() => setShowReschedule(false)}
              sx={{
                border: `1px solid ${border.primary}`,
                color: fg.secondary,
                borderRadius: radiusTokens.sm ?? 8,
                px: 2.2,
                py: 0.9,
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Cancel
            </Box>
          </Stack>
        </Box>
      )}
    </Box>
  );
}
