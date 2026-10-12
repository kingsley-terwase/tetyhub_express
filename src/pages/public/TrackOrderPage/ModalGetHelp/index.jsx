// @ts-nocheck
import Overlay from "../Overlay";
import { Typography, Stack } from "@mui/material";
import { typefaces } from "@/lib/theme";
import HelpOption from "../HelpOption";
import { Warning24Regular, ChatBubblesQuestion24Regular, DocumentQuestionMark24Regular } from "@fluentui/react-icons";

export default function ModalGetHelp({ border, fg, main, navigate, orderId, setShowHelp, showHelp }) {
  return (
    showHelp && (
      <Overlay onClose={() => setShowHelp(false)}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 16,
            fontWeight: 800,
            color: fg.primary,
            mb: 1.8,
          }}
        >
          How can we help?
        </Typography>
        <Stack gap={1}>
          <HelpOption
            icon={Warning24Regular}
            label="Report an issue with this order"
            onClick={() => {
              setShowHelp(false);
              navigate("/support/report", { state: { orderId } });
            }}
            border={border}
            fg={fg}
            main={main}
          />
          <HelpOption
            icon={ChatBubblesQuestion24Regular}
            label="Chat with TetyHub support"
            onClick={() => {
              setShowHelp(false);
              navigate("/support/chat", { state: { orderId } });
            }}
            border={border}
            fg={fg}
            main={main}
          />
          <HelpOption
            icon={DocumentQuestionMark24Regular}
            label="Browse FAQs"
            onClick={() => {
              setShowHelp(false);
              navigate("/faq");
            }}
            border={border}
            fg={fg}
            main={main}
          />
        </Stack>
      </Overlay>
    )
  );
}
