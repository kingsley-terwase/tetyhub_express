import { Stack, Box, Typography, TextField, InputAdornment, MenuItem } from "@mui/material";
import { spacingTokens, radius } from "@/lib/theme";
import { SearchRegular, AddRegular } from "@fluentui/react-icons";
import { Table, TableHead, TableBody } from "@/components/ui";
import { columns } from "../lib";
import { CampaignRow } from "../CampaignRow";
import { TablePagination } from "@/components/shared";

export default function Campaigns({ bg, border, fg, filter, filtered, inputSx, main, pg, search, selected, setCreateOpen, setDeleteItem, setDeleteOpen, setEditOpen, setFilter, setSearch, toggleOne }) {
  return (
    <Stack gap={spacingTokens.md}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: fg.primary }}
          >
            Campaigns
          </Typography>
          <Typography variant="caption" sx={{ color: fg.tertiary }}>
            {filtered.length} campaigns
          </Typography>
        </Box>
      </Stack>
    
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
            placeholder="Search campaigns…"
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
            {["all", "active", "paused", "ended"].map((s) => (
              <MenuItem
                key={s}
                value={s}
                sx={{ fontSize: 13, textTransform: "capitalize" }}
              >
                {s === "all" ? "All Status" : s}
              </MenuItem>
            ))}
          </TextField>
    
          <Stack
            direction="row"
            alignItems="center"
            gap={0.6}
            onClick={() => setCreateOpen(true)}
            sx={{
              ml: "auto",
              px: 1.5,
              py: 0.8,
              borderRadius: 1.5,
              cursor: "pointer",
              backgroundColor: main.primary,
              "&:hover": { opacity: 0.9 },
            }}
          >
            <AddRegular fontSize={16} color="#fff" />
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
              New Campaign
            </span>
          </Stack>
        </Stack>
    
        <Table>
          <TableHead columns={[...columns, { label: "Actions" }]} />
          <TableBody
            loading={false}
            count={pg.paginated.length}
            span={columns.length + 1}
          >
            {pg.paginated.map((row) => (
              <CampaignRow
                key={row.id}
                row={row}
                selected={selected.includes(row.id)}
                onSelect={() => toggleOne(row.id)}
                onEdit={() => setEditOpen(true)}
                // @ts-ignore
                onDelete={() => setDeleteItem(row) || setDeleteOpen(true)}
              />
            ))}
          </TableBody>
        </Table>
    
        <TablePagination {...pg} total={filtered.length} />
      </Box>
    </Stack>
  );
}
