import { paths } from "@/lib/slug";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { SectionBar, SmartImage } from "@/components/market";
import { Bone } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";

/** Round image tiles for the live product categories. */
export default function TopCategories({ categories, loading = false }) {
  const navigate = useNavigate();
  const { fg } = useColor();
  if (!loading && !categories.length) return null;
  return (
    <Box>
      <SectionBar title="Shop by category" to="/categories" />
      <Box sx={{ display: "grid", gap: { xs: 2, md: 3 }, px: { xs: 2, md: 3 }, gridTemplateColumns: { xs: "repeat(3, 1fr)", sm: "repeat(4, 1fr)", md: "repeat(6, 1fr)" } }}>
        {(loading ? Array.from({ length: 6 }, (_, i) => ({ id: i, skeleton: true })) : categories.slice(0, 12)).map((c, i) => c.skeleton ? <Box key={i} sx={{ textAlign: "center" }}><Bone h="auto" r="50%" sx={{ aspectRatio: "1/1", maxWidth: 150, mx: "auto" }} /><Bone h={14} w="60%" sx={{ mx: "auto", mt: 1.25 }} /></Box> : (
          <Box key={c.id} onClick={() => navigate(paths.category(c))} className="th-pop th-zoom" sx={{ textAlign: "center", cursor: "pointer", animationDelay: `${i * 45}ms`, "&:hover .ring": { borderColor: palette.accent, transform: "translateY(-6px)" } }}>
            <Box className="ring" sx={{ mx: "auto", width: "100%", maxWidth: 150, borderRadius: "50%", overflow: "hidden", border: "3px solid transparent", boxShadow: "0 12px 28px -14px rgba(11,27,51,.5)", transition: "all .3s cubic-bezier(.2,.8,.2,1)" }}>
              <SmartImage src={c.image || c.thumbnail || c.image_url} alt={c.name} ratio="1 / 1" />
            </Box>
            <Typography sx={{ mt: 1.25, fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: fg.primary }}>{c.name}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
