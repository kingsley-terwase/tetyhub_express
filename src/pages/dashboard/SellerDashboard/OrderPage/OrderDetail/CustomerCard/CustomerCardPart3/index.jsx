import { Box, Typography } from "@mui/material";
import { ChevronUpRegular, ChevronDownRegular } from "@fluentui/react-icons";

export default function CustomerCardPart3({ expanded, fg, setExpanded }) {
  return (
    <Box
      onClick={() => setExpanded((v) => !v)}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.5,
        cursor: "pointer",
        color: fg.tertiary,
        mt: 0.5,
        "&:hover": { color: fg.primary },
      }}
    >
      <Typography variant="caption" fontWeight={600}>
        {expanded ? "Hide details" : "View full details"}
      </Typography>
      {expanded ? (
        <ChevronUpRegular fontSize={13} />
      ) : (
        <ChevronDownRegular fontSize={13} />
      )}
    </Box>
  );
}
