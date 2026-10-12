// @ts-nocheck
import { AVATAR_PALETTE } from "./data";

export const money = (n) => `₦${Number(n || 0).toLocaleString("en-NG")}`;

export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export const avatarColor = (seed = "") => {
  let h = 0;
  for (let i = 0; i < seed.length; i++)
    h = (h * 31 + seed.charCodeAt(i)) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[Math.abs(h)];
};
