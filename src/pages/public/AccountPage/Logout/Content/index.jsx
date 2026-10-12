// @ts-nocheck
import { Box } from "@mui/material";
import OverviewSection from "../../OverviewSection";
import OrdersSection from "../../OrdersSection";
import InboxSection from "../../InboxSection";
import ReviewsSection from "../../ReviewsSection";
import VouchersSection from "../../VouchersSection";
import WishlistSection from "../../WishlistSection";
import SellersSection from "../../SellersSection";
import RecentSection from "../../RecentSection";
import ProfileSection from "../../ProfileSection";
import PaymentSection from "../../PaymentSection";
import AddressesSection from "../../AddressesSection";
import NewsletterSection from "../../NewsletterSection";
import CookiesSection from "../../CookiesSection";
import CloseAccountSection from "../../CloseAccountSection";

export default function Content({ activeSection, bg, border, fg, main, navigate, setActiveSection }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      {activeSection === "overview" && (
        <OverviewSection
          navigate={navigate}
          setActiveSection={setActiveSection}
          bg={bg}
          fg={fg}
          border={border}
          main={main}
        />
      )}
      {activeSection === "orders" && (
        <OrdersSection
          navigate={navigate}
          bg={bg}
          fg={fg}
          border={border}
          main={main}
        />
      )}
      {activeSection === "inbox" && (
        <InboxSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "reviews" && (
        <ReviewsSection
          navigate={navigate}
          bg={bg}
          fg={fg}
          border={border}
          main={main}
        />
      )}
      {activeSection === "vouchers" && (
        <VouchersSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "wishlist" && (
        <WishlistSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "sellers" && (
        <SellersSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "recent" && (
        <RecentSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "profile" && (
        <ProfileSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "payment" && (
        <PaymentSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "addresses" && (
        <AddressesSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "newsletter" && (
        <NewsletterSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "cookies" && (
        <CookiesSection bg={bg} fg={fg} border={border} main={main} />
      )}
      {activeSection === "close" && (
        <CloseAccountSection bg={bg} fg={fg} border={border} main={main} />
      )}
    </Box>
  );
}
