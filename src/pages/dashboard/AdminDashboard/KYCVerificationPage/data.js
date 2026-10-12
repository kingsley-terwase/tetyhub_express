// @ts-nocheck
export const APPLICANTS = [
  {
    id: "k1",
    name: "Kaduna Kitchens",
    owner: "Fatima Bello",
    docs: [
      { type: "Government ID", status: "verified" },
      { type: "Proof of address", status: "verified" },
      { type: "Business registration", status: "pending" },
    ],
    status: "pending",
  },
  {
    id: "k2",
    name: "Bright Frame Studio",
    owner: "Tunde Alaba",
    docs: [
      { type: "Government ID", status: "verified" },
      { type: "Proof of address", status: "pending" },
      { type: "Business registration", status: "pending" },
      { type: "Bank verification", status: "pending" },
    ],
    status: "pending",
  },
  {
    id: "k3",
    name: "Naija Cleaners",
    owner: "Grace Effiong",
    docs: [
      { type: "Government ID", status: "verified" },
      { type: "Proof of address", status: "verified" },
      { type: "Business registration", status: "verified" },
    ],
    status: "verified",
  },
  {
    id: "k4",
    name: "QuickFix Autos",
    owner: "Ibrahim Sule",
    docs: [
      { type: "Government ID", status: "rejected" },
      { type: "Proof of address", status: "verified" },
    ],
    status: "rejected",
  },
];

export const TABS = [
  { key: "pending", label: "Pending" },
  { key: "verified", label: "Verified" },
  { key: "rejected", label: "Rejected" },
];
