// @ts-nocheck
import { Stack } from "@mui/material";
import StatBlock from "../StatBlock";
import { money } from "../../data";
import { palette } from "@/lib/theme";

export default function AdminOrdersPagePart1({ avg, border, disputes, fg, gmv }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Gross merchandise value"
        value={money(gmv)}
        fg={fg}
        border={border}
      />
      <StatBlock
        label="Average order value"
        value={money(avg)}
        fg={fg}
        border={border}
      />
      <StatBlock
        label="Open disputes"
        value={String(disputes)}
        fg={fg}
        border={border}
        accent={disputes > 0 ? palette.danger : undefined}
      />
    </Stack>
  );
}
