// @ts-nocheck
import { TextField, Stack, Typography, MenuItem } from "@mui/material";
import { CircleFilled } from "@fluentui/react-icons";
import { agentStatuses } from "../../UseAgentForm";

/**
 * @param {{ value:string, onChange:any, inputSx:object, fg:any, statusDot:Record<string,string> }} props
 */
function AgentStatusField({ value, onChange, inputSx, fg, statusDot }) {
  return (
    <TextField
      select
      fullWidth
      size="small"
      label="Initial Status"
      value={value}
      onChange={onChange}
      sx={inputSx}
      SelectProps={{
        renderValue: (val) => (
          <Stack direction="row" alignItems="center" gap={0.8}>
            <CircleFilled
              fontSize={10}
              color={statusDot[val] ?? fg.tertiary}
              style={{ display: "block", flexShrink: 0 }}
            />
            <Typography
              sx={{
                fontSize: 13,
                color: fg.primary,
                textTransform: "capitalize",
              }}
            >
              {val}
            </Typography>
          </Stack>
        ),
      }}
    >
      {agentStatuses.map((st) => (
        <MenuItem key={st} value={st} sx={{ fontSize: 13 }}>
          <Stack direction="row" alignItems="center" gap={1}>
            <CircleFilled
              fontSize={10}
              color={statusDot[st] ?? fg.tertiary}
              style={{ display: "block" }}
            />
            <span style={{ textTransform: "capitalize" }}>{st}</span>
          </Stack>
        </MenuItem>
      ))}
    </TextField>
  );
}

export default AgentStatusField;
