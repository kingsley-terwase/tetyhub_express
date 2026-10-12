import { Stack, Box, Typography } from "@mui/material";
import { DeleteRegular } from "@fluentui/react-icons";

export default function ItemToBe({ bg, border, dangerBg, dangerColor, description, fg, itemName }) {
  return (
    <Stack gap={2.2}>
      <Stack direction="row" gap={1.5} alignItems="flex-start">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            backgroundColor: dangerBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <DeleteRegular fontSize={22} color={dangerColor} />
        </Box>
    
        <Typography
          variant="body2"
          sx={{
            color: fg.secondary,
            lineHeight: 1.6,
            mt: 0.4,
          }}
        >
          {description}
        </Typography>
      </Stack>
    
      {itemName && (
        <Box
          sx={{
            px: 1.6,
            py: 1.2,
            borderRadius: 2,
            backgroundColor: bg.secondary,
            border: `1px solid ${border.primary}`,
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 600,
              color: fg.tertiary,
              mb: 0.4,
              textTransform: "uppercase",
              letterSpacing: ".4px",
            }}
          >
            Item to be deleted
          </Typography>
    
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 600,
              color: fg.primary,
            }}
          >
            {itemName}
          </Typography>
        </Box>
      )}
    </Stack>
  );
}
