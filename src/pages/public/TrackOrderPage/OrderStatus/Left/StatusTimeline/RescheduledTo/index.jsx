// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Clock24Regular } from "@fluentui/react-icons";
import { PROVIDER } from "../../../../data";

export default function RescheduledTo({ bg, cancelled, fg, main, newDate, newTime, rescheduled, schedule }) {
  return (
    !cancelled && (
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          mt: 3,
          p: 1.6,
          backgroundColor: bg.secondary,
          borderRadius: radiusTokens.sm ?? 8,
        }}
      >
        <Clock24Regular
          style={{ fontSize: 17, color: main.primary, flexShrink: 0 }}
        />
        <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
          {rescheduled ? (
            <>
              Rescheduled to <b>{newDate}</b> at <b>{newTime}</b>
            </>
          ) : (
            <>
              {PROVIDER.name} confirmed your booking — arriving{" "}
              <b>{schedule.date}</b> at <b>{schedule.time}</b>
            </>
          )}
        </Typography>
      </Stack>
    )
  );
}
