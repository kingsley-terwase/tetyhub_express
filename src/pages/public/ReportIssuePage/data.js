// @ts-nocheck
import { keyframes } from "@emotion/react";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ringPop = keyframes`
  0% { transform: scale(0.6); opacity: 0; }
  60% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

export const CATEGORIES = [
  {
    key: "no_show",
    label: "Provider didn't show up",
    hint: "They missed the scheduled time",
  },
  {
    key: "not_as_described",
    label: "Job not as described",
    hint: "Work quality or scope issue",
  },
  {
    key: "damage",
    label: "Property damage",
    hint: "Something was broken or damaged",
  },
  {
    key: "billing",
    label: "Overcharged / billing issue",
    hint: "Wrong amount or extra charges",
  },
  {
    key: "safety",
    label: "Safety concern",
    hint: "Conduct or safety during the job",
  },
  {
    key: "other",
    label: "Something else",
    hint: "Doesn't fit the categories above",
  },
];
