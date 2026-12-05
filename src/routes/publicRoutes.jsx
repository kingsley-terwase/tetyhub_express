import { Navigate, Route } from "react-router-dom";
import { FocusLayout, PublicLayout } from "@/layouts";
import { AboutPage, AccountPage, BookDetailPage, BookReaderPage, BooksPage, LibraryPage, CartPage, CategoryListingPage, CheckoutPage, ContactPage, FAQPage, HomePage, HowItWorksPage, OrderConfirmedPage, PoliciesPage, SellPage, ServiceDetailPage, ServicesPage, StorePage, SupportPage, TrackOrderPage } from "@/pages/public";
import ProductDetailPage from "@/pages/public/ProductPage";
import { OrderDetailPage, ReturnDetailPage, ReturnsListPage } from "@/pages/orders";
import RequireAuth from "@/Utils/RequireAuth";
import RequireCustomer from "@/Utils/RequireCustomer";
import PublicPage from "./PublicPage";

/** Route definitions (kept out of the main router so each file stays short). */
export function publicRoutes() {
  return (
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/categories" element={<CategoryListingPage />} />
      <Route path="/category/:slug" element={<CategoryListingPage />} />
      <Route path="/products/:slugId" element={<ProductDetailPage />} />
      <Route path="/sell" element={<SellPage />} />
      <Route path="/store" element={<Navigate to="/categories" replace />} />
      <Route path="/store/:vendorId" element={<StorePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/service/:slugId" element={<ServiceDetailPage />} />
      <Route path="/books" element={<BooksPage />} />
      <Route path="/books/:slugId" element={<BookDetailPage />} />
      <Route path="/books/:slugId/read" element={<BookReaderPage />} />
      <Route path="/library" element={<LibraryPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/support/report" element={<Navigate to="/support" replace />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/support/chat" element={<Navigate to="/support" replace />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/policies" element={<PoliciesPage />} />

      {/* Customer-only account area (sellers/admins are sent to their dashboard) */}
      <Route element={<RequireCustomer />}>
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/orders/:id" element={<PublicPage><OrderDetailPage scope="customer" backPath="/account?section=orders" returnsPath="/account?section=returns" trackPath="/track-order" /></PublicPage>} />
        <Route path="/account/returns" element={<PublicPage><ReturnsListPage detailPath={(id) => `/account/returns/${id}`} ordersPath="/account?section=orders" /></PublicPage>} />
        <Route path="/account/returns/:id" element={<PublicPage><ReturnDetailPage backPath="/account?section=returns" orderPath={(id) => `/account/orders/${id}`} /></PublicPage>} />
        <Route path="/review" element={<Navigate to="/account?section=reviews" replace />} />
      </Route>
    </Route>
  );
}

/**
 * Buying flow + order tracking: slim header (logo, steps, secure badge) and footer instead of the
 * marketplace chrome. Cart is open to guests; the rest need a signed-in account.
 */
export function focusRoutes() {
  return (
    <Route element={<FocusLayout />}>
      <Route path="/cart" element={<CartPage />} />
      <Route element={<RequireAuth />}>
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmed" element={<OrderConfirmedPage />} />
        <Route path="/track-order" element={<TrackOrderPage />} />
      </Route>
    </Route>
  );
}
