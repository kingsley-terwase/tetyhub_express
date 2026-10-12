import { MOCK_SERVICES } from "@/mocks/marketplace";

export { SERVICE_CATEGORIES } from "./categories";
export { buildServiceDetail } from "./detail";

/** Public service listings: mock until a public services endpoint exists (see mocks/marketplace/services.js). */
export const SERVICES = MOCK_SERVICES;
export const DEFAULT_SERVICE = MOCK_SERVICES[0];
