// @ts-nocheck
import { keyframes } from "@emotion/react";

export const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(0,0,0,0.18); }
  100% { box-shadow: 0 0 0 10px rgba(0,0,0,0); }
`;

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const slideUp = keyframes`
  from { opacity: 0; transform: translate(-50%, 12px); }
  to { opacity: 1; transform: translate(-50%, 0); }
`;

export const STAGES = [
  { key: "placed", label: "Placed", stamp: "31 Jul, 2:41 PM" },
  { key: "confirmed", label: "Confirmed", stamp: "31 Jul, 3:05 PM" },
  { key: "in_progress", label: "In progress", stamp: null },
  { key: "completed", label: "Completed", stamp: null },
];

export const PROVIDER = {
  name: "SparkleCo",
  phone: "+234 803 000 1122",
};

export const INITIAL_THREAD = [
  {
    from: "provider",
    text: "Hi! Just confirming your window cleaning for the 4th — see you then 😊",
    time: "3:06 PM",
  },
];
