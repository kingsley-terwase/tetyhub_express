// @ts-nocheck
import { palette } from "@/lib/theme";

export const TICKETS = [
  {
    id: "t1",
    subject: "Can't verify my bank account for payouts",
    requester: "Tunde Alaba",
    email: "tunde@brightframe.co",
    type: "Payments",
    priority: "high",
    status: "pending",
    assigned: "Chinelo Umeh",
    time: "1h ago",
    messages: [
      {
        from: "Tunde Alaba",
        text: "I keep getting 'account mismatch' when trying to link my bank account for payouts.",
      },
      {
        from: "Chinelo Umeh",
        text: "Thanks for flagging — can you confirm the account name matches your registered business name exactly?",
      },
    ],
  },
  {
    id: "t2",
    subject: "How do I change my listing category?",
    requester: "Fatima Bello",
    email: "fatima@kadunakitchens.ng",
    type: "Account",
    priority: "low",
    status: "open",
    assigned: null,
    time: "3h ago",
    messages: [
      {
        from: "Fatima Bello",
        text: "I listed under 'Catering' but it should be under 'Home services'. How do I fix this myself?",
      },
    ],
  },
  {
    id: "t3",
    subject: "App keeps crashing when uploading photos",
    requester: "David Eze",
    email: "d.eze@outlook.com",
    type: "Technical",
    priority: "medium",
    status: "open",
    assigned: null,
    time: "5h ago",
    messages: [
      {
        from: "David Eze",
        text: "Every time I try to upload more than 3 photos to a listing the app closes completely.",
      },
    ],
  },
  {
    id: "t4",
    subject: "Refund never arrived after 5 business days",
    requester: "Grace Effiong",
    email: "grace@naijacleaners.ng",
    type: "Payments",
    priority: "high",
    status: "pending",
    assigned: "Ada Okafor",
    time: "1d ago",
    messages: [
      {
        from: "Grace Effiong",
        text: "My refund for TH-402760 was approved 5 days ago but I haven't received it yet.",
      },
      {
        from: "Ada Okafor",
        text: "Checking with our payments partner now, will update you within 24 hours.",
      },
    ],
  },
  {
    id: "t5",
    subject: "Question about the service fee percentage",
    requester: "Emeka Obi",
    email: "emeka.obi90@gmail.com",
    type: "General",
    priority: "low",
    status: "resolved",
    assigned: "Yusuf Danladi",
    time: "2d ago",
    messages: [
      {
        from: "Emeka Obi",
        text: "What percentage does TetyHub take from each completed order?",
      },
      {
        from: "Yusuf Danladi",
        text: "Our current service fee is 1.5% of the order subtotal, deducted before payout.",
      },
    ],
  },
];

export const PRIORITY_COLOR = { high: palette.danger, medium: palette.warning, low: "#8B949E" };

export const TABS = [
  { key: "open", label: "Open" },
  { key: "pending", label: "Pending" },
  { key: "resolved", label: "Resolved" },
];
