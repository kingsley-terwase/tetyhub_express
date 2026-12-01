// @ts-nocheck
import { call, fetchResult } from "./http";

/**
 * Orders per role.
 *   customer  GET /orders · GET /orders/view/:id
 *   vendor    GET /vendor/orders (list URL is blank in Postman — assumed) · GET /vendor/orders/:id
 *   admin     GET /admin/orders?order_status= · GET /admin/orders/:id
 */
const PATHS = {
  customer: { list: "/orders", view: (id) => `/orders/view/${id}` },
  vendor: { list: "/vendor/orders", view: (id) => `/vendor/orders/${id}` },
  admin: { list: "/admin/orders", view: (id) => `/admin/orders/${id}` },
};

export const ordersApi = (scope = "customer") => {
  const p = PATHS[scope] ?? PATHS.customer;
  return { list: (params) => fetchResult(p.list, params), view: (id) => fetchResult(p.view(id)) };
};

/**
 * Returns (customer) — POST /orders/:id/return · GET /returns · GET /returns/:id
 * Postman has no saved body for create; fields are taken from the response:
 * { reason, description, return_type, reason_type, items:[{ order_item_id, quantity, condition }] }.
 */
export const returnsApi = {
  create: (orderId, body) => call("post", `/orders/${orderId}/return`, { body }),
  list: (params) => fetchResult("/returns", params),
  view: (id) => fetchResult(`/returns/${id}`),
};
