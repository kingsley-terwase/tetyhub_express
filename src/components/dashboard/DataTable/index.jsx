import { useColor } from "@/contexts/color";
import { Box } from "@mui/material";

/* ─────────────────────────────── Table ─────────────────────────────── */

/** Lightweight responsive table: columns = [{ key, label, render?, align?, width? }]. */
export function DataTable({ columns, rows, rowKey = "id", onRowClick, empty }) {
  const { fg, border, bg } = useColor();
  if (!rows?.length) return empty ?? null;
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
        <Box component="thead">
          <Box component="tr" sx={{ backgroundColor: bg.secondary }}>
            {columns.map((c) => (
              <Box key={c.key} component="th" sx={{ textAlign: c.align ?? "left", px: 2.5, py: 1.25, width: c.width, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: fg.tertiary, borderBottom: `1px solid ${border.primary}`, whiteSpace: "nowrap" }}>
                {c.label}
              </Box>
            ))}
          </Box>
        </Box>
        <Box component="tbody">
          {rows.map((row) => (
            <Box key={row[rowKey]} component="tr" onClick={onRowClick ? () => onRowClick(row) : undefined} sx={{ cursor: onRowClick ? "pointer" : "default", "&:hover": { backgroundColor: bg.secondary }, "&:last-of-type td": { borderBottom: "none" } }}>
              {columns.map((c) => (
                <Box key={c.key} component="td" sx={{ textAlign: c.align ?? "left", px: 2.5, py: 1.5, fontSize: 14, color: fg.primary, borderBottom: `1px solid ${border.secondary}`, verticalAlign: "middle" }}>
                  {c.render ? c.render(row) : row[c.key]}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default DataTable;
