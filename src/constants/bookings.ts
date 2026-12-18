import type {
  BookedCall,
  CallRequest,
  CallStat,
  LocalMoment,
  UpcomingCall,
} from "@/types/bookings";

/** Demo confirmed calls until the Bookings module has real data (the two calls in Figma C27). */
export const DEMO_BOOKED_CALLS: readonly BookedCall[] = [
  {
    id: "call-ananya",
    name: "Ananya Rao",
    date: "2026-10-21",
    start: 18 * 60,
    kind: "voice",
  },
  {
    id: "call-mamaearth",
    name: "Mamaearth",
    date: "2026-10-22",
    start: 14 * 60,
    kind: "video",
  },
];

/** Join opens this many minutes before a call. */
export const JOIN_WINDOW_MINUTES = 10;
/** C51 UX note: the call reminder appears on any dashboard page this many minutes before a call. */
export const REMINDER_WINDOW_MINUTES = 30;
/** Requests expire this long after they're made… */
export const REQUEST_EXPIRY_MINUTES = 48 * 60;
/** …or this long before the call, whichever comes first. */
export const REQUEST_CUTOFF_MINUTES = 2 * 60;

/**
 * Fixed "now" for the demo Bookings page — Mon, Oct 5 2026, 3:52 PM IST, the moment in Figma C48
 * (Kabir's 4:00 PM call is 8 min away, so Join is open). Set to null to use the real clock.
 */
export const DEMO_CALLS_NOW: LocalMoment | null = {
  date: "2026-10-05",
  minutes: 15 * 60 + 52,
};

export const DEMO_CALL_REQUESTS: readonly CallRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    history: "First-time booking",
    kind: "video",
    date: "2026-10-08",
    start: 16 * 60,
    duration: 30,
    price: 1500,
    requestedAt: { date: "2026-10-04", minutes: 14 * 60 },
    fanSince: "2026-08",
    message:
      "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
    otherRequestsForSlot: 1,
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    history: "Booked 2 calls before",
    kind: "voice",
    date: "2026-10-09",
    start: 11 * 60,
    duration: 15,
    price: 800,
    requestedAt: { date: "2026-10-05", minutes: 8 * 60 },
    fanSince: "2026-03",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
];

export const DEMO_UPCOMING_CALLS: readonly UpcomingCall[] = [
  {
    id: "call-kabir",
    name: "Kabir Singh",
    kind: "video",
    date: "2026-10-05",
    start: 16 * 60,
    duration: 30,
    price: 1500,
  },
  {
    id: "call-ananya-7",
    name: "Ananya Rao",
    kind: "voice",
    date: "2026-10-07",
    start: 18 * 60,
    duration: 15,
    price: 800,
  },
  {
    id: "call-meera",
    name: "Meera Iyer",
    kind: "video",
    date: "2026-10-10",
    start: 12 * 60,
    duration: 30,
    price: 1500,
  },
];

/** Placeholder numbers, as in Figma. */
export const DEMO_CALL_STATS: readonly CallStat[] = [
  { id: "live", label: "Total live streams", value: 1000, change: 12 },
  { id: "video", label: "Total video calls", value: 1000, change: 12 },
  { id: "audio", label: "Total audio calls", value: 1000, change: 12 },
  { id: "bookings", label: "Total bookings", value: 1000, change: 12 },
];

/** C23/C32 — brand-side numbers the right-column stats add to the fan ones (brands aren’t built yet). */
export const DEMO_BRAND_REQUESTS = 2;
export const DEMO_BRAND_CALLS_THIS_WEEK = 2;

/** C23/C32 — "Earned from calls · Oct ₹24,300 · +18% vs September" */
export const DEMO_CALL_EARNINGS = {
  month: "Oct",
  amount: 24300,
  changePercent: 18,
  previousMonth: "September",
} as const;
