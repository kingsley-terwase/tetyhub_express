// @ts-nocheck
import SectionCard from "../../../SectionCard";
import { Stack, Typography } from "@mui/material";
import { Edit24Regular, CheckmarkCircle24Filled } from "@fluentui/react-icons";

export default function Newsletter({ bg, border, fg, main, setActiveSection }) {
  return (
    <SectionCard border={border} bg={bg}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 1.2 }}
      >
        <Typography
          sx={{
            fontSize: 11.5,
            fontWeight: 700,
            color: fg.tertiary,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Newsletter
        </Typography>
        <Edit24Regular
          onClick={() => setActiveSection("newsletter")}
          style={{ fontSize: 15, color: main.primary, cursor: "pointer" }}
        />
      </Stack>
      <Stack direction="row" alignItems="center" gap={0.6}>
        <CheckmarkCircle24Filled
          style={{ fontSize: 15, color: main.primary }}
        />
        <Typography
          sx={{ fontSize: 13, color: fg.primary, fontWeight: 600 }}
        >
          Subscribed to order updates & offers
        </Typography>
      </Stack>
    </SectionCard>
  );
}
