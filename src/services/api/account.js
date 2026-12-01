// @ts-nocheck
import { call, fetchResult } from "./http";

/** Profile — GET /profile · PATCH /profile/update (urlencoded; `avatar` is a base64 data URL). */
export const profileApi = {
  get: () => fetchResult("/profile"),
  update: (body) => call("patch", "/profile/update", { body, form: true }),
};

/** Shipping addresses — POST /address/create · GET /addresses · PATCH /address/update/:id · DELETE /address/delete/:id */
export const addressApi = {
  list: () => fetchResult("/addresses"),
  create: (body) => call("post", "/address/create", { body, form: true }),
  update: (id, body) => call("patch", `/address/update/${id}`, { body, form: true }),
  remove: (id) => call("delete", `/address/delete/${id}`),
};

/** Signed-in user's own activity — GET /activity-logs · GET /activity-logs/:id */
export const activityApi = {
  list: (params) => fetchResult("/activity-logs", params),
  get: (id) => fetchResult(`/activity-logs/${id}`),
};

/** Sessions — GET /auth/user/sessions · POST /auth/sessions/revoke/:sessionId */
export const sessionApi = {
  list: () => fetchResult("/auth/user/sessions"),
  revoke: (sessionId) => call("post", `/auth/sessions/revoke/${sessionId}`),
};
