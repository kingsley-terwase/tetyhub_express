// @ts-nocheck
import { Grid, TextField, Stack, Typography, MenuItem } from "@mui/material";
import { agentTypes, agentModels } from "../../UseAgentForm";
import { FlashRegular } from "@fluentui/react-icons";
import { typeColors } from "../data";

// ── Type + Model ──────────────────────────────────────────────────────────────
/**
 * @param {{ form:any, errors:any, set:any, inputSx:object, fg:any }} props
 */
export function AgentTypeModelFields({ form, errors, set, inputSx, fg }) {
  return (
    <Grid container spacing={1.5}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          select
          fullWidth
          size="small"
          label="Agent Type *"
          value={form.type}
          onChange={set("type")}
          error={!!errors.type}
          helperText={errors.type}
          sx={inputSx}
          SelectProps={{
            renderValue: (val) => (
              <Stack direction="row" alignItems="center" gap={0.8}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: typeColors[val] ?? fg.tertiary,
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ fontSize: 13, color: fg.primary }}>
                  {val}
                </Typography>
              </Stack>
            ),
          }}
        >
          {agentTypes.map((t) => (
            <MenuItem key={t} value={t} sx={{ fontSize: 13 }}>
              <Stack direction="row" alignItems="center" gap={1}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: typeColors[t],
                    display: "inline-block",
                  }}
                />
                {t}
              </Stack>
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          select
          fullWidth
          size="small"
          label="Model *"
          value={form.model}
          onChange={set("model")}
          error={!!errors.model}
          helperText={errors.model}
          sx={inputSx}
        >
          {agentModels.map((m) => (
            <MenuItem key={m} value={m} sx={{ fontSize: 13 }}>
              <Stack direction="row" alignItems="center" gap={1}>
                <FlashRegular
                  fontSize={14}
                  color={fg.tertiary}
                  style={{ display: "block" }}
                />
                {m}
              </Stack>
            </MenuItem>
          ))}
        </TextField>
      </Grid>
    </Grid>
  );
}

export default AgentTypeModelFields;
