// @ts-nocheck
import { Stack, Select, MenuItem } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { STATES, AREAS_BY_STATE } from "../../data";

export default function DeliveryReturnsPart1({ area, handleStateChange, setArea, state }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1} sx={{ mb: 1.4 }}>
      <Select
        size="small"
        value={state}
        onChange={(e) => handleStateChange(e.target.value)}
        sx={{ flex: 1, fontSize: 12.5, fontFamily: typefaces.primary }}
      >
        {STATES.map((s) => (
          <MenuItem
            key={s}
            value={s}
            sx={{ fontSize: 12.5, fontFamily: typefaces.primary }}
          >
            {s}
          </MenuItem>
        ))}
      </Select>
      <Select
        size="small"
        value={area}
        onChange={(e) => setArea(e.target.value)}
        sx={{
          flex: { xs: 1, sm: 1.4 },
          fontSize: 12.5,
          fontFamily: typefaces.primary,
        }}
      >
        {AREAS_BY_STATE[state].map((a) => (
          <MenuItem
            key={a}
            value={a}
            sx={{ fontSize: 12.5, fontFamily: typefaces.primary }}
          >
            {a}
          </MenuItem>
        ))}
      </Select>
    </Stack>
  );
}
