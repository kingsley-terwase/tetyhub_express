// @ts-nocheck
import { TextField, InputAdornment } from "@mui/material";
import { TextDescriptionRegular } from "@fluentui/react-icons";

/**
 * @param {{ value:string, onChange:any, inputSx:object, fg:any }} props
 */
function AgentDescriptionField({ value, onChange, inputSx, fg }) {
  return (
    <TextField
      fullWidth
      size="small"
      multiline
      rows={3}
      label="Description (optional)"
      placeholder="What does this agent do? What data does it use?"
      value={value}
      onChange={onChange}
      sx={inputSx}
      InputProps={{
        startAdornment: (
          <InputAdornment
            position="start"
            sx={{ alignSelf: "flex-start", mt: 1.2 }}
          >
            <TextDescriptionRegular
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

export default AgentDescriptionField;
