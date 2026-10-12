// @ts-nocheck
export function formatPrice(price, currencyCode) {
    if (price === undefined || price === null) return "—";

    const amount = Number(price).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return currencyCode ? `${currencyCode} ${amount}` : amount;
}
