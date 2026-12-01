// @ts-nocheck
import axiosInstance from "@/Utils/AxiosInstance";

/**
 * Shared request helpers for every domain module in this folder.
 * Rule: send each body in the encoding the Postman collection uses
 * (`form: true` → application/x-www-form-urlencoded, otherwise JSON).
 */

/** Plain object → urlencoded body. Skips undefined / null / "" so optional fields stay optional. */
export function urlencoded(payload = {}) {
  const params = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    params.append(key, typeof value === "object" ? JSON.stringify(value) : value);
  });
  return params;
}

const FORM_HEADERS = { "Content-Type": "application/x-www-form-urlencoded" };

/**
 * One call for every verb. Resolves `{ result, message }` and throws when the
 * API answers `success:false` (HTTP errors are thrown by axios as usual).
 */
export async function call(method, url, { params, body, form = false } = {}) {
  const res = await axiosInstance.request({
    method,
    url,
    params,
    data: body === undefined ? undefined : form ? urlencoded(body) : body,
    headers: form && body !== undefined ? FORM_HEADERS : undefined,
  });
  if (res.data?.success === false) throw new Error(res.data?.message || "Request failed");
  return { result: res.data?.result ?? null, message: res.data?.message ?? "" };
}

/** GET → just the `result`. */
export async function fetchResult(url, params) {
  return (await call("get", url, { params })).result;
}

/**
 * Normalises every list envelope the API uses into `{ rows, total }`:
 *   [..] · { rows, total } · { data, pagination } · { items, pagination } · { data, total }
 */
export function toPage(result) {
  if (Array.isArray(result)) return { rows: result, total: result.length };
  const rows = result?.rows ?? result?.data ?? result?.items ?? [];
  const list = Array.isArray(rows) ? rows : [];
  const total = Number(result?.total ?? result?.pagination?.total ?? list.length) || 0;
  return { rows: list, total };
}

/** `offset`/`limit` for a 1-based page. */
export const pageParams = (page = 1, limit = 10) => ({ offset: (page - 1) * limit, limit });
