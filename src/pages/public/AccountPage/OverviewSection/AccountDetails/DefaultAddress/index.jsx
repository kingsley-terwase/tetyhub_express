// @ts-nocheck
import SectionCard from "../../../SectionCard";
import { Stack, Typography } from "@mui/material";
import { Edit24Regular } from "@fluentui/react-icons";
import { DEFAULT_ADDRESS } from "../../../data";

export default function DefaultAddress({ bg, border, fg, main, setActiveSection }) {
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
          Default Address
        </Typography>
        <Edit24Regular
          onClick={() => setActiveSection("addresses")}
          style={{ fontSize: 15, color: main.primary, cursor: "pointer" }}
        />
      </Stack>
      <Typography sx={{ fontSize: 14, fontWeight: 700, color: fg.primary }}>
        {DEFAULT_ADDRESS.name}
      </Typography>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.3 }}>
        {DEFAULT_ADDRESS.line}
      </Typography>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
        {DEFAULT_ADDRESS.area}
      </Typography>
    </SectionCard>
  );
}
