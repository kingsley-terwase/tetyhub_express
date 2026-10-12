import { PublicLayout } from "@/layouts";
import { AboutPage, AccountPage, CartPage, CategoryListingPage, CheckoutPage, ContactPage, FAQPage, HomePage, HowItWorksPage, OrderConfirmedPage, PoliciesPage, ReportIssuePage, ReviewPage, SellPage, ServiceDetailPage, ServicesPage, StorePage, SupportChatPage, TrackOrderPage } from "@/pages/public";
import ProductDetailPage from "@/pages/public/CategoryListingPage/ProductDetails";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function publicRoutes() {
  return (
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/categories" element={<CategoryListingPage />} />
      <Route path="/category/:categoryId" element={<CategoryListingPage />} />
      <Route path="/products/:id" element={<ProductDetailPage />} />
      <Route path="/sell" element={<SellPage />} />
      <Route path="/store" element={<StorePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/service/:id" element={<ServiceDetailPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order-confirmed" element={<OrderConfirmedPage />} />
      <Route path="/track-order" element={<TrackOrderPage />} />
      <Route path="/review" element={<ReviewPage />} />
      <Route path="/support/report" element={<ReportIssuePage />} />
      <Route path="/support/chat" element={<SupportChatPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/policies" element={<PoliciesPage />} />
      <Route path="/account" element={<AccountPage />} />
    </Route>
  );
}
