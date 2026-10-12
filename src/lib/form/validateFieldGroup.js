/**
 * @typedef {(value:any) => (string|null|undefined)} ValidationRule
 */

/**
 * @param {string} field
 * @param {any} value
 * @param {Record<string, ValidationRule[]>} rules
 * @returns {string|null}
 */
export function validateField(field, value, rules) {
  const fieldRules = rules?.[field];

  if (!Array.isArray(fieldRules) || fieldRules.length === 0) {
    return null;
  }

  for (const rule of fieldRules) {
    if (typeof rule !== "function") continue;

    const error = rule(value);
    if (error) return error;
  }

  return null;
}

/**
 * @param {Record<string, any>} formData
 * @param {Record<string, ValidationRule[]>} rules
 * @returns {Record<string,string>}
 */
export function getValidationErrors(formData, rules) {
  /** @type {Record<string,string>} */
  const errors = {};

  if (!rules) return errors;

  for (const field in rules) {
    const error = validateField(field, formData?.[field], rules);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
