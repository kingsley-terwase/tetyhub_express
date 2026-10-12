import { Book24Regular, Box24Regular, Briefcase24Regular, Camera24Regular, Gift24Regular, Heart24Regular, Home24Regular, Laptop24Regular, LightbulbFilament24Regular, PaintBrush24Regular, Phone24Regular, Sparkle24Regular, Wrench24Regular } from "@fluentui/react-icons";
import { rules } from "@/config/platform";

const ICONS = {
  cleaning: Home24Regular, design: PaintBrush24Regular, tutoring: Book24Regular, photography: Camera24Regular,
  repairs: Phone24Regular, beauty: Sparkle24Regular, events: Gift24Regular, home: Wrench24Regular,
  tech: Laptop24Regular, fitness: Heart24Regular, logistics: Box24Regular, business: Briefcase24Regular,
};

/** Service categories come from src/config/platform.js (rules.serviceCategories). */
export const SERVICE_CATEGORIES = rules.serviceCategories.map((c) => ({
  id: c.id,
  label: c.label,
  icon: ICONS[c.id] ?? LightbulbFilament24Regular,
}));
