import { Box, Stack, TextField, InputAdornment, MenuItem } from "@mui/material";
import { radius, spacingTokens } from "@/lib/theme";
import { SearchRegular, AddRegular } from "@fluentui/react-icons";
import { Button, Table, TableHead, TableBody } from "@/components/ui";
import { columns } from "../lib";
import { AiRow } from "../AiRow";
import { TablePagination } from "@/components/shared/index.js";

export default function NewAgent({ bg, border, fg, filter, filtered, inputSx, main, pg, search, selected, setDeleteItem, setDeleteOpen, setFilter, setModalOpen, setSearch, toggleAgent, toggleOne }) {
  return (
    <Box
      sx={{
        borderRadius: radius[8],
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.secondary,
        overflow: "hidden",
      }}
    >
      <Stack
        direction="row"
        gap={1}
        flexWrap="wrap"
        alignItems="center"
        sx={{
          p: spacingTokens.md,
          borderBottom: `1px solid ${border.primary}`,
        }}
      >
        <TextField
          size="small"
          placeholder="Search agents…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            pg.setPage(1);
          }}
          sx={{ ...inputSx, width: 240 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRegular fontSize={16} color={fg.tertiary} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          size="small"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            pg.setPage(1);
          }}
          sx={{ ...inputSx, width: 140 }}
        >
          {["all", "running", "idle", "failed"].map((s) => (
            <MenuItem
              key={s}
              value={s}
              sx={{ fontSize: 13, textTransform: "capitalize" }}
            >
              {s === "all" ? "All Status" : s}
            </MenuItem>
          ))}
        </TextField>
    
        <Button
          startContent={<AddRegular fontSize={16} />}
          onClick={() => setModalOpen(true)}
          sx={{
            ml: "auto",
            px: 1.5,
            py: 0.8,
            backgroundColor: main.primary,
            color: "#fff",
            "&:hover": { opacity: 0.9 },
          }}
        >
          New Agent
        </Button>
      </Stack>
    
      <Table>
        <TableHead columns={columns} />
        <TableBody
          loading={false}
          count={pg.paginated.length}
          span={columns.length}
        >
          {pg.paginated.map((row) => (
            <AiRow
              key={row.id}
              row={row}
              selected={selected.includes(row.id)}
              onSelect={() => toggleOne(row.id)}
              onToggle={toggleAgent}
              onDelete={() => {
                setDeleteItem(row);
                setDeleteOpen(true);
              }}
            />
          ))}
        </TableBody>
      </Table>
    
      <TablePagination {...pg} total={filtered.length} />
    </Box>
  );
}
