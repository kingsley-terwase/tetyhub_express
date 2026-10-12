// @ts-nocheck
import { Stack } from "@mui/material";
import { fadeUp } from "../../../data";
import ActionRow from "../../../ActionRow";
import { Receipt24Regular, Chat24Regular, Box24Regular } from "@fluentui/react-icons";

export default function RightOrderRecapPart1({ border, fg, main, navigate }) {
  return (
    <Stack
      gap={1}
      sx={{ animation: `${fadeUp} 0.4s ease-out 0.1s both` }}
    >
      <ActionRow
        icon={Receipt24Regular}
        label="Download receipt"
        onClick={() => {}}
        border={border}
        fg={fg}
        main={main}
      />
      <ActionRow
        icon={Chat24Regular}
        label="Message your provider"
        onClick={() => {}}
        border={border}
        fg={fg}
        main={main}
      />
      <ActionRow
        icon={Box24Regular}
        label="Track this order"
        onClick={() => navigate("/track-order")}
        border={border}
        fg={fg}
        main={main}
      />
    </Stack>
  );
}
