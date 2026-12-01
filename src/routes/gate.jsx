import { USE_MOCKS } from "@/config/platform";
import ComingSoonPage from "@/pages/shared/ComingSoonPage";

/**
 * Modules with no live endpoint yet. In sample-data mode (VITE_USE_SAMPLE_DATA=true) the
 * designed demo page renders; in production visitors get a consistent "coming soon" page.
 */
export const gate = (element, title) => (USE_MOCKS ? element : <ComingSoonPage title={title} />);
