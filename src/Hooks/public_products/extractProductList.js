// @ts-nocheck
export function extractProductList(result) {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.products)) return result.products;
    if (Array.isArray(result?.data)) return result.data;
    if (Array.isArray(result?.items)) return result.items;
    console.warn("useProducts: couldn't find a products array in response", result);
    return [];
}
