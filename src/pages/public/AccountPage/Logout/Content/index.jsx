// @ts-nocheck
import { Box } from "@mui/material";
import OverviewSection from "../../OverviewSection";
import OrdersSection from "../../OrdersSection";
import ReturnsSection from "../../ReturnsSection";
import InboxSection from "../../InboxSection";
import ReviewsSection from "../../ReviewsSection";
import WishlistSection from "../../WishlistSection";
import SavedServicesSection from "../../SavedServicesSection";
import ProfileSection from "../../ProfileSection";
import AddressesSection from "../../AddressesSection";
import SecuritySection from "../../SecuritySection";
import ActivitySection from "../../ActivitySection";
import CookiesSection from "../../CookiesSection";

const SECTIONS = {
  overview: OverviewSection,
  orders: OrdersSection,
  returns: ReturnsSection,
  inbox: InboxSection,
  reviews: ReviewsSection,
  wishlist: WishlistSection,
  bookmarks: SavedServicesSection,
  profile: ProfileSection,
  addresses: AddressesSection,
  security: SecuritySection,
  activity: ActivitySection,
  cookies: CookiesSection,
};

export default function Content({ activeSection, bg, border, fg, main, navigate, setActiveSection }) {
  const Section = SECTIONS[activeSection] ?? OverviewSection;
  return (
    <Box sx={{ minWidth: 0 }}>
      <Section navigate={navigate} setActiveSection={setActiveSection} bg={bg} fg={fg} border={border} main={main} />
    </Box>
  );
}
