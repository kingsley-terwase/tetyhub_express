// @ts-nocheck
import { call, fetchResult } from "./http";

/** Service bookmarks — POST /services/:id/bookmark · GET /service-bookmarks · DELETE /services/bookmarks/:bookmarkId/remove */
export const bookmarkApi = {
  add: (serviceId) => call("post", `/services/${serviceId}/bookmark`),
  list: (params) => fetchResult("/service-bookmarks", params),
  remove: (bookmarkId) => call("delete", `/services/bookmarks/${bookmarkId}/remove`),
};

/** Reviews — POST /reviews/product/:id/create · POST /reviews/service/:id/create (urlencoded rating + comment). */
export const reviewApi = {
  create: (kind, id, body) => call("post", `/reviews/${kind === "service" ? "service" : "product"}/${id}/create`, { body, form: true }),
};
