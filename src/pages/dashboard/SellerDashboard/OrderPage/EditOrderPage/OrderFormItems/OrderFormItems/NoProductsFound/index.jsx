import { Box, Typography, Stack } from "@mui/material";
import { AddRegular } from "@fluentui/react-icons";

export default function NoProductsFound({ bg, border, fg, main, onAdd, results, search, setSearch }) {
  return (
    search && (
      <Box
        sx={{
          borderRadius: 1.5,
          border: `1px solid ${border.primary}`,
          mb: 1.5,
          overflow: "hidden",
        }}
      >
        {results.length === 0 ? (
          <Typography
            variant="caption"
            sx={{ color: fg.tertiary, p: 1.5, display: "block" }}
          >
            No products found
          </Typography>
        ) : (
          results.map((p, i) => (
            <Stack
              key={p.id}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{
                px: 1.5,
                py: 1,
                borderBottom:
                  i < results.length - 1
                    ? `1px solid ${border.primary}`
                    : "none",
                "&:hover": { backgroundColor: bg.tertiary },
                cursor: "pointer",
              }}
              onClick={() => {
                onAdd({ ...p, qty: 1 });
                setSearch("");
              }}
            >
              <Box>
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{ color: fg.primary }}
                >
                  {p.name}
                </Typography>
                <Typography variant="caption" sx={{ color: fg.tertiary }}>
                  {p.sku}
                </Typography>
              </Box>
              <Stack direction="row" alignItems="center" gap={1}>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{ color: fg.primary }}
                >
                  ${p.price}
                </Typography>
                <AddRegular
                  fontSize={16}
                  color={main.primary}
                  style={{ display: "block" }}
                />
              </Stack>
            </Stack>
          ))
        )}
      </Box>
    )
  );
}
