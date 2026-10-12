// @ts-nocheck
export function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, String(value));
    });
    return params;
}

export const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };
