/**
 * Pretty, shareable URLs.
 *   /category/phones-tablets      (category.slug, or slugified name)
 *   /products/iphone-13-128gb-42  (name + id — the id after the last dash is what the API needs)
 *   /service/deep-cleaning-7
 *   /books/the-lagos-founder-101
 * Old numeric links such as /category/1 or /products/42 still resolve and are rewritten to the pretty form.
 */
export const slugify = (value) =>
  String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);

export const slugId = (name, id) => `${slugify(name) || "item"}-${id}`;

const TRAILING_ID = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|\d+)$/i;

/** "iphone-13-128gb-42" → "42"; a bare "42" or uuid passes straight through. */
export const parseSlugId = (param) => {
  const m = String(param ?? "").match(TRAILING_ID);
  return m ? m[1] : String(param ?? "");
};

/** Finds a category from a URL param by slug, slugified name or (legacy) id. */
export const findCategory = (categories, param) => {
  const p = String(param ?? "");
  return (
    categories.find((c) => c.slug === p) ||
    categories.find((c) => slugify(c.name) === p) ||
    categories.find((c) => String(c.id) === p) ||
    categories.find((c) => String(c.id) === parseSlugId(p)) ||
    null
  );
};

export const paths = {
  category: (c) => `/category/${c.slug || slugify(c.name)}`,
  product: (p) => `/products/${slugId(p.name ?? p.title, p.id)}`,
  service: (s) => `/service/${slugId(s.title ?? s.name, s.id)}`,
  book: (b) => `/books/${slugId(b.title, b.id)}`,
};
