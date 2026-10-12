import { useState } from "react";
import { Box, InputBase } from "@mui/material";
import { ChevronDown24Regular, Search24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

const SCOPES = [
  { id: "products", label: "Products", path: "/categories" },
  { id: "services", label: "Services", path: "/services" },
];

/** Search with a Products / Services scope switch. */
export default function SearchBar({ autoFocus = false }) {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  const [scope, setScope] = useState(SCOPES[0]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(`${scope.path}${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ position: "relative", display: "flex", alignItems: "center", width: "100%", maxWidth: 720, height: 46, borderRadius: radius.full, border: `2px solid transparent`, backgroundColor: bg.secondary, transition: "all .2s", "&:focus-within": { borderColor: palette.accent, backgroundColor: bg.tertiary, boxShadow: `0 0 0 4px ${palette.accent}22` } }}>
      <Box component="button" type="button" onClick={() => setOpen((o) => !o)} sx={{ display: "flex", alignItems: "center", gap: 0.5, height: "100%", pl: 2, pr: 1.25, border: 0, cursor: "pointer", background: "none", borderRight: `1px solid ${border.primary}`, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: fg.primary }}>
        {scope.label} <ChevronDown24Regular style={{ fontSize: 16, transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }} />
      </Box>
      {open && (
        <Box className="th-pop" sx={{ position: "absolute", top: 52, left: 0, zIndex: 10, minWidth: 150, p: 0.75, borderRadius: radius[5], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, boxShadow: "0 18px 40px -14px rgba(0,0,0,.3)" }}>
          {SCOPES.map((s) => (
            <Box key={s.id} onClick={() => { setScope(s); setOpen(false); }} sx={{ px: 1.5, py: 1, borderRadius: radius[3], cursor: "pointer", fontWeight: 700, fontSize: 14, color: s.id === scope.id ? palette.primary : fg.primary, "&:hover": { backgroundColor: bg.secondary } }}>{s.label}</Box>
          ))}
        </Box>
      )}
      <InputBase autoFocus={autoFocus} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${scope.label.toLowerCase()}, brands and categories`} inputProps={{ "aria-label": "Search" }} sx={{ flexGrow: 1, px: 1.75, fontSize: 14.5, color: fg.primary }} />
      <Box component="button" type="submit" aria-label="Search" sx={{ height: 36, mr: 0.6, px: 2.5, display: "flex", alignItems: "center", gap: 0.75, border: 0, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: "#fff", backgroundColor: palette.accent, transition: "transform .2s", "&:hover": { transform: "scale(1.04)" } }}>
        <Search24Regular style={{ fontSize: 18 }} /> <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>Search</Box>
      </Box>
    </Box>
  );
}
