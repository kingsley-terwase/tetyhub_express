import { Box } from "@mui/material";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";

/** Grey skeleton blocks so the ad is seen in context without loading real pages. */
const Sk = ({ h = 14, w = "100%", r = 6, sx }) => {
  const { border } = useColor();
  return <Box sx={{ height: h, width: w, borderRadius: `${r}px`, backgroundColor: border.primary, opacity: 0.8, ...sx }} />;
};
const Grid = ({ n = 4, h = 90 }) => <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: `repeat(${n}, 1fr)` }}>{Array.from({ length: n }, (_, i) => <Sk key={i} h={h} r={10} />)}</Box>;

/** `slot` is the ad node; `where` is the placement id so we can position it like the real page does. */
export default function PageMock({ where, wire, slot }) {
  const { bg } = useColor();
  const header = <Box sx={{ height: 34, borderRadius: "8px", backgroundColor: palette.primary, opacity: 0.9, display: "flex", alignItems: "center", px: 1.5, gap: 1 }}><Sk h={12} w={60} sx={{ backgroundColor: "#fff", opacity: 0.8 }} /><Sk h={12} w="38%" sx={{ backgroundColor: "#fff", opacity: 0.25, ml: 2 }} /></Box>;
  const body = {
    home: <>{where === "home-leaderboard" ? null : <Sk h={84} r={14} />}<Grid n={6} h={44} />{where === "home-leaderboard" && slot}<Grid n={5} h={80} />{where === "home-billboard" && slot}<Grid n={5} h={70} />{where === "home-lower" && slot}</>,
    category: <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: "26% 1fr" }}><Box sx={{ display: "grid", gap: 1.5, alignContent: "start" }}><Sk h={110} r={10} />{where === "category-sidebar" && slot}</Box><Box sx={{ display: "grid", gap: 1.5 }}>{where === "category-top" && slot}<Grid n={3} h={100} />{where === "category-inline" ? <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: "repeat(3, 1fr)" }}><Sk h={150} r={10} />{slot}<Sk h={150} r={10} /></Box> : <Grid n={3} h={100} />}</Box></Box>,
    product: <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1.1fr 1fr" }}><Sk h={260} r={14} /><Box sx={{ display: "grid", gap: 1.5, alignContent: "start" }}><Sk h={18} w="80%" /><Sk h={28} w="50%" /><Sk h={44} r={22} />{slot}</Box></Box>,
    list: <>{slot}<Grid n={3} h={110} /><Grid n={3} h={110} /></>,
    cart: <Box sx={{ display: "grid", gap: 1.5 }}><Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: "1fr 30%" }}><Box sx={{ display: "grid", gap: 1.5 }}><Sk h={64} r={10} /><Sk h={64} r={10} /></Box><Sk h={140} r={12} /></Box>{slot}</Box>,
    dash: <Box sx={{ display: "grid", gap: 1.5 }}><Sk h={22} w="40%" />{slot}<Grid n={4} h={70} /><Sk h={130} r={12} /></Box>,
  }[wire];
  return <Box sx={{ p: 1.5, display: "grid", gap: 1.5, backgroundColor: bg.dashboard }}>{wire !== "dash" && header}{body}</Box>;
}
