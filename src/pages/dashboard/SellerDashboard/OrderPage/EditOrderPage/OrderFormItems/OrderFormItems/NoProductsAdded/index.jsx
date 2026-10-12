import { Stack, Typography, Box, IconButton, Divider } from "@mui/material";
import { BoxRegular, DeleteRegular } from "@fluentui/react-icons";

export default function NoProductsAdded({ border, fg, items, main, onQtyChange, onRemove }) {
  return (
    items.length === 0 ? (
      <Stack
        alignItems="center"
        gap={0.5}
        py={3}
        sx={{ borderRadius: 1.5, border: `1px dashed ${border.primary}` }}
      >
        <BoxRegular
          fontSize={28}
          color={fg.tertiary}
          style={{ display: "block" }}
        />
        <Typography variant="caption" sx={{ color: fg.tertiary }}>
          No products added yet
        </Typography>
      </Stack>
    ) : (
      <Box
        sx={{
          borderRadius: 1.5,
          border: `1px solid ${border.primary}`,
          overflow: "hidden",
        }}
      >
        {items.map((item, i) => (
          <Box key={item.id}>
            <Stack
              direction="row"
              alignItems="center"
              gap={1.5}
              px={1.5}
              py={1.2}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="body2"
                  fontWeight={600}
                  sx={{ color: fg.primary }}
                  noWrap
                >
                  {item.name}
                </Typography>
                <Typography variant="caption" sx={{ color: fg.tertiary }}>
                  {item.sku} · ${item.price}
                </Typography>
              </Box>
              <Stack
                direction="row"
                alignItems="center"
                gap={0.5}
                sx={{
                  border: `1px solid ${border.primary}`,
                  borderRadius: 1,
                  overflow: "hidden",
                }}
              >
                <IconButton
                  size="small"
                  sx={{ borderRadius: 0, px: 0.8 }}
                  onClick={() =>
                    item.qty > 1
                      ? onQtyChange(item.id, item.qty - 1)
                      : onRemove(item.id)
                  }
                >
                  <Typography
                    sx={{
                      fontSize: 16,
                      lineHeight: 1,
                      color: fg.secondary,
                      fontWeight: 700,
                    }}
                  >
                    −
                  </Typography>
                </IconButton>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: fg.primary,
                    minWidth: 24,
                    textAlign: "center",
                  }}
                >
                  {item.qty}
                </Typography>
                <IconButton
                  size="small"
                  sx={{ borderRadius: 0, px: 0.8 }}
                  onClick={() => onQtyChange(item.id, item.qty + 1)}
                >
                  <Typography
                    sx={{
                      fontSize: 16,
                      lineHeight: 1,
                      color: fg.secondary,
                      fontWeight: 700,
                    }}
                  >
                    +
                  </Typography>
                </IconButton>
              </Stack>
              <Typography
                variant="body2"
                fontWeight={700}
                sx={{ color: fg.primary, minWidth: 56, textAlign: "right" }}
              >
                ${(item.price * item.qty).toFixed(2)}
              </Typography>
              <IconButton size="small" onClick={() => onRemove(item.id)}>
                <DeleteRegular
                  fontSize={15}
                  color={main.error}
                  style={{ display: "block" }}
                />
              </IconButton>
            </Stack>
            {i < items.length - 1 && (
              <Divider sx={{ borderColor: border.primary }} />
            )}
          </Box>
        ))}
      </Box>
    )
  );
}
