// @ts-nocheck
import { TextField, InputAdornment } from "@mui/material";
import { BotRegular } from "@fluentui/react-icons";

// ── Name ─────────────────────────────────────────────────────────────────────
/**
 * @param {{ value:string, error:string, onChange:any, inputSx:object, fg:any }} props
 */
export function AgentNameField({ value, error, onChange, inputSx, fg }) {
  return (
    <TextField
      fullWidth
      size="small"
      label="Agent Name *"
      placeholder="e.g. Product Recommender"
      value={value}
      onChange={onChange}
      error={!!error}
      helperText={error}
      sx={inputSx}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <BotRegular
              fontSize={16}
              color={fg.tertiary}
              style={{ display: "block" }}
            />
          </InputAdornment>
        ),
      }}
    />
  );
}

export default AgentNameField;
