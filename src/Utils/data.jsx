// @ts-nocheck
import { keyframes } from "@emotion/react";

/**
 * AppLoader — full-screen branded loading state.
 *
 * Usage:
 *   const [ready, setReady] = useState(false);
 *   return ready ? <App /> : <AppLoader show onHidden={() => {}} />;
 *
 * Or with real progress (data fetch, asset preload, etc):
 *   <AppLoader show progress={pct} />
 *
 * Props:
 *   show       — boolean. Set false to trigger the exit animation.
 *   progress   — optional 0–100 number. Omit for a smooth indeterminate bar.
 *   onHidden   — called once the exit transition finishes (unmount here).
 *   primary    — brand accent color (defaults to TetyHub blue).
 *   tagline    — small line under the wordmark.
 */

export const drift = keyframes`
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(3%, -4%) scale(1.06); }
  100% { transform: translate(0, 0) scale(1); }
`;

export const drift2 = keyframes`
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(-4%, 3%) scale(1.08); }
  100% { transform: translate(0, 0) scale(1); }
`;

export const ringSpin = keyframes`
  to { transform: rotate(360deg); }
`;

export const breathe = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
`;

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const shimmer = keyframes`
  0%   { transform: translateX(-60%); }
  100% { transform: translateX(160%); }
`;

export const dotPulse = keyframes`
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.35; }
  40% { transform: scale(1); opacity: 1; }
`;
