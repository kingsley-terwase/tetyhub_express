// @ts-nocheck
import { keyframes } from "@emotion/react";

export const drift = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(3%, -3%); }
`;

export const drift2 = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-3%, 3%); }
`;

export const livePulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

export const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;
