// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock } from "../../data";
import { LOG } from "../data";
import { palette } from "@/lib/theme";

export default function AdminActivityLogPagePart1({ admins }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Actions today"
        value={String(
          LOG.filter(
            (l) => l.time.includes("h ago") || l.time.includes("m ago"),
          ).length,
        )}
      />
      <StatBlock label="Active admins" value={String(admins.length)} />
      <StatBlock
        label="Refunds issued"
        value={String(LOG.filter((l) => l.type === "refund").length)}
        accent={palette.warning}
      />
    </Stack>
  );
}
