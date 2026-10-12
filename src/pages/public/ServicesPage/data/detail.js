import { rules } from "@/config/platform";

const REVIEWERS = ["Folake A.", "Michael E.", "Uche N.", "Zainab K."];
const COMMENTS = [
  "Booked through TetyHub and the whole process was smooth from first message to final delivery. Would book again.",
  "Professional, punctual, and exactly what was promised in the listing. No surprises on the final price.",
  "Good experience overall. Communication was a little slow at first but the work itself was excellent.",
  "Delivered ahead of schedule and accommodated a last-minute change I asked for.",
];

const cap = (n) => Math.min(Math.round(n), rules.maxBookingValue);

function buildPackages(s) {
  const base = cap(s.startingPrice);
  const common = { excludes: s.excludes ?? [], buyerProvides: s.buyerProvides ?? [] };
  return [
    { name: "Basic", price: base, turnaround: s.duration ?? "Standard", features: s.includes ?? ["Single session or visit", "In-app support"], highlighted: true, ...common },
    { name: "Standard", price: cap(base * 1.8), turnaround: "Priority scheduling", features: ["Everything in Basic", "Priority scheduling", "1 extra revision or visit"], highlighted: false, ...common },
    { name: "Premium", price: cap(base * 2.6), turnaround: "Fastest available", features: ["Everything in Standard", "Fastest available slot", "Follow-up check after the job"], highlighted: false, ...common },
  ];
}

function buildAbout(s) {
  return [
    { heading: "What you get", body: `${s.providerName} handles this from first consultation to final delivery — you're not left coordinating between multiple people. Packages can be adjusted slightly to fit your brief once you're in touch.` },
    { heading: "How booking works", body: `Choose a fixed-price package and send a booking request. The provider accepts or declines within ${rules.bookingResponseHours} hours. You pay through Paystack, TetyHub holds the money, and it is released only after you confirm the job is done (or automatically after ${rules.escrowAutoReleaseHours.default} hours). Contact details unlock after payment.` },
    { heading: `Why book with ${s.providerName}`, body: `${s.completedJobs}+ completed jobs and a ${s.rating}-star average across ${s.ratingCount} reviews. ${s.verified ? "ID, selfie and bank-account name were checked by a TetyHub team member." : "This provider has not yet completed identity verification — read reviews carefully."}` },
    { heading: "Cancellation & rescheduling", body: `Free cancellation up to ${rules.cancellation.freeUntilHoursBefore} hours before your scheduled time. Later cancellations carry a ${rules.cancellation.lateFeePercent}% fee paid to the provider. If a provider doesn't show up, you get a full refund and they receive a strike.` },
  ];
}

const buildReviews = (s) =>
  REVIEWERS.map((name, i) => ({
    name,
    verified: i !== 2,
    rating: Math.max(3, Math.min(5, s.rating - (i % 2))),
    date: new Date(Date.now() - (i + 1) * 9 * 86_400_000).toLocaleDateString("en-GB"),
    comment: COMMENTS[i % COMMENTS.length],
  }));

/** Expands a card-level service into everything the detail page needs. */
export function buildServiceDetail(service) {
  return {
    ...service,
    packages: buildPackages(service),
    aboutSections: buildAbout(service),
    reviews: buildReviews(service),
    ratingBreakdown: [{ stars: 5, percent: 62 }, { stars: 4, percent: 24 }, { stars: 3, percent: 8 }, { stars: 2, percent: 4 }, { stars: 1, percent: 2 }],
  };
}
