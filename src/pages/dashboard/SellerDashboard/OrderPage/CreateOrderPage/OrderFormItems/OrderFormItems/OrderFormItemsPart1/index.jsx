import { TextField, InputAdornment } from "@mui/material";
import { SearchRegular } from "@fluentui/react-icons";

export default function OrderFormItemsPart1({ fg, inputSx, search, setSearch }) {
  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search products to add…"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      sx={{ ...inputSx, mb: 1 }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchRegular
              fontSize={15}
              color={fg.tertiary}
              style={{ display: "block" }}
            />
          </InputAdornment>
        ),
      }}
    />
  );
}
