// @ts-nocheck
/**
 * Converts a plain object into application/x-www-form-urlencoded — required by every /auth/* endpoint
 * @param {{ [s: string]: any; } | ArrayLike<any>} payload
 */
export function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, value);
    });
    return params;
}

export const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };
