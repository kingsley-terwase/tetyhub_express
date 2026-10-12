// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * @typedef {Object} FilterParams
 * @property {Record<string, unknown>} filters - Current filter values.
 * @property {number}                  page    - Current 1-based page number.
 * @property {string}                  search  - Current search string.
 */

// ─── Pure utility ─────────────────────────────────────────────────────────────

/**
 * Converts a filter snapshot into a URL query string.
 * Skips values that are `null`, `undefined`, or `""`.
 * Omits `page` when it equals `1`.
 *
 * @param {Object} [params]
 * @param {Record<string, unknown>} [params.filters]
 * @param {number}                  [params.page]
 * @param {string}                  [params.search]
 * @returns {string} URL-encoded query string, e.g. `"search=foo&fromDate=2024-01-01"`.
 *
 * @example
 * buildQuery({ filters: { fromDate: "2024-01-01", toDate: "" }, page: 2, search: "foo" });
 * // → "search=foo&page=2&fromDate=2024-01-01"
 */
export function buildQuery({ filters, page, search } = {}) {
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  if (page && page > 1) query.set("page", String(page));
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value != null && value !== "") query.set(key, String(value));
    });
  }
  return query.toString();
}
