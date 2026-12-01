// @ts-nocheck
import { call, fetchResult } from "./http";

/** Store settings — PATCH /vendor/settings/update (urlencoded) · public store GET /vendor/:id */
export const storeApi = {
  update: (body) => call("patch", "/vendor/settings/update", { body, form: true }),
  publicProfile: (vendorId) => fetchResult(`/vendor/${vendorId}`),
};

/** KYC — POST /vendor/kyc/identity · POST /vendor/kyc/address (images are base64 data URLs). */
export const kycApi = {
  identity: (body) => call("post", "/vendor/kyc/identity", { body, form: true }),
  address: (body) => call("post", "/vendor/kyc/address", { body, form: true }),
};

/**
 * Subscription — GET /vendor/subscriptions/me · POST …/trial · POST …/checkout · POST …/cancel
 * (Postman's "downgrade" request has no URL, so cancel-at-period-end is the supported way down.)
 */
export const subscriptionApi = {
  me: () => fetchResult("/vendor/subscriptions/me"),
  startTrial: () => call("post", "/vendor/subscriptions/trial"),
  checkout: (body) => call("post", "/vendor/subscriptions/checkout", { body, form: true }),
  cancel: () => call("post", "/vendor/subscriptions/cancel"),
};
