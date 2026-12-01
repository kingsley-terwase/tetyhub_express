// @ts-nocheck
import { useAuthStore } from "@/store/auth";
import { kycApi, shippingApi, storeApi, subscriptionApi } from "@/services/api";
import { useApiMutation, useApiQuery } from "./api";

/** PATCH /vendor/settings/update */
export const useUpdateStore = () => useApiMutation((body) => storeApi.update(body), { success: "Store settings saved", invalidate: ["store"] });

/** GET /vendor/:id — public store profile. */
export const usePublicStore = (vendorId) => useApiQuery(["store", vendorId], () => storeApi.publicProfile(vendorId), { enabled: Boolean(vendorId) });

/** POST /vendor/kyc/identity · POST /vendor/kyc/address */
export function useKycSubmit() {
  const identity = useApiMutation((body) => kycApi.identity(body), { success: (r) => r?.message || "Identity submitted for review" });
  const address = useApiMutation((body) => kycApi.address(body), { success: (r) => r?.message || "Address proof submitted for review" });
  return { identity, address };
}

/** GET /vendor/subscriptions/me → { subscription, effectivePlan, plans } */
export const useSubscription = () => useApiQuery(["subscription"], subscriptionApi.me, { enabled: useAuthStore((s) => s.isAuthenticated) });

/** trial · checkout (returns Paystack authorization_url) · cancel */
export function useSubscriptionActions() {
  const invalidate = ["subscription"];
  const trial = useApiMutation(() => subscriptionApi.startTrial(), { invalidate });
  const checkout = useApiMutation((body) => subscriptionApi.checkout(body), { success: null });
  const cancel = useApiMutation(() => subscriptionApi.cancel(), { invalidate });
  return { trial, checkout, cancel };
}

/** GET /vendor/shipping-categories — for the product form's package type. */
export const useShippingCategories = () => useApiQuery(["shipping-categories"], shippingApi.categories, { staleTime: 10 * 60_000 });
