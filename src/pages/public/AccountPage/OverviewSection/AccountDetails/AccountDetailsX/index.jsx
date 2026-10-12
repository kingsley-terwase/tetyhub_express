// @ts-nocheck
import SectionCard from "../../../SectionCard";
import { Stack, Typography } from "@mui/material";
import { Edit24Regular } from "@fluentui/react-icons";
import { USER } from "../../../data";

export default function AccountDetailsX({ bg, border, fg, main, setActiveSection }) {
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
          Account Details
        </Typography>
        <Edit24Regular
          onClick={() => setActiveSection("profile")}
          style={{ fontSize: 15, color: main.primary, cursor: "pointer" }}
        />
      </Stack>
      <Typography sx={{ fontSize: 14, fontWeight: 700, color: fg.primary }}>
        {USER.name}
      </Typography>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.3 }}>
        {USER.email}
      </Typography>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
        {USER.phone}
      </Typography>
    </SectionCard>
  );
}
