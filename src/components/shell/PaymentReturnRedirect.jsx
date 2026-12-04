import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Paystack sends the buyer back to the app root with ?trxref=…&reference=… (the callback URL
 * configured on the gateway). Whenever that happens, forward them to the confirmation page
 * and keep the reference, so a successful checkout never ends on the home page.
 */
export default function PaymentReturnRedirect() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname !== "/") return;
    const p = new URLSearchParams(search);
    const reference = p.get("reference") ?? p.get("trxref");
    if (!reference) return;
    const q = new URLSearchParams({ reference });
    navigate(`/order-confirmed?${q.toString()}`, { replace: true });
  }, [pathname, search, navigate]);

  return null;
}
