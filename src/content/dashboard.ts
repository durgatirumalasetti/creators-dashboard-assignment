import { ROUTES } from "@/constants/routes";

export type DashboardNavIcon =
  | "house"
  | "calendar"
  | "chat"
  | "chart"
  | "handshake"
  | "lightning"
  | "images"
  | "wallet"
  | "book";

export interface DashboardNavItem {
  label: string;
  icon: DashboardNavIcon;
  /** Only sections that have been built get a link; the rest render as inert items. */
  href?: string;
  badge?: number;
}

export interface DashboardNavSection {
  label: string;
  items: DashboardNavItem[];
}

export const DASHBOARD_CONTENT = {
  brand: "Creators.app",
  navLabel: "Dashboard",
  websiteLabel: "Your website",
  openWebsiteLabel: "Open your website",
  accountMenuLabel: "Account menu",
  /** "creators.app/username" */
  siteUrl: (username: string) => `creators.app/${username}`,
  sections: [
    {
      label: "Overview",
      items: [
        { label: "Home", icon: "house" },
        { label: "Bookings", icon: "calendar", href: ROUTES.bookings },
        { label: "Messages", icon: "chat" },
        { label: "Analytics", icon: "chart" },
      ],
    },
    {
      label: "Main",
      items: [
        { label: "Brands & Work", icon: "handshake", badge: 3 },
        { label: "DM Automation", icon: "lightning" },
        { label: "Scheduling Posts", icon: "images" },
      ],
    },
    {
      label: "More",
      items: [
        { label: "Wallet & Earnings", icon: "wallet" },
        { label: "Learn & Earn", icon: "book" },
      ],
    },
  ] satisfies DashboardNavSection[],
  badgeLabel: (count: number) => `${count} new`,
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  logoutLabel: "Log out",
  loggingOutLabel: "Logging out…",
} as const;

export const BOOKINGS_CONTENT = {
  metaTitle: "Bookings",
  title: "Bookings",
  subtitle: "Get booked for 1:1 calls by fans and brands.",
  hero: {
    eyebrow: "Bookings · 1:1 calls",
    titleLines: ["Get paid for your time,", "and let brands come to you"],
    body: "Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.",
    ctaLabel: "Set up bookings",
    footnote:
      "Takes about 3 minutes. Nothing goes live until you share your link.",
    /** Illustration only — a sample of what an incoming request looks like. */
    preview: {
      initial: "P",
      name: "Priya Sharma",
      meta: "Video · 30 min · Thu 4:00 PM",
      price: "₹1,500",
      declineLabel: "Decline",
      acceptLabel: "Accept",
      tag: "Nike wants a collab call",
    },
  },
  getStarted: {
    heading: "Get started · 2 steps",
    progress: (done: number, total: number) => `${done} of ${total} done`,
    optionalLabel: "Optional",
    steps: [
      {
        title: "Set your hours & prices",
        body: "Pick when people can book you and what each call costs — all on one page.",
        action: {
          label: "Set hours & prices",
          href: ROUTES.bookingsAvailability,
        },
      },
      {
        title: "Let AI take brand calls",
        body: "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.",
        optional: true,
      },
    ],
  },
} as const;

export const AVAILABILITY_CONTENT = {
  metaTitle: "Availability",
  backLabel: "Bookings",
  title: "Availability",
  subtitle: "Set when people can book you, and what your calls cost.",
  timezoneLabel: "Time zone",
  saveLabel: "Save availability",
  savingLabel: "Saving…",
  savedToast: "Availability saved · Your booked calls stay as they are",
  saveError: "Couldn't save your availability. Please try again.",
  weekly: {
    title: "Weekly hours",
    body: "Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.",
    days: {
      mon: "Monday",
      tue: "Tuesday",
      wed: "Wednesday",
      thu: "Thursday",
      fri: "Friday",
      sat: "Saturday",
      sun: "Sunday",
    },
    unavailable: "Unavailable",
    addSymbol: "+",
    addLabel: (day: string) => `Add hours on ${day}`,
    editLabel: (day: string, range: string) => `Edit ${day} ${range}`,
    copyLabel: "Copy",
    copyAriaLabel: (day: string) => `Copy ${day}’s hours to other days`,
    note: "Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.",
  },
  unavailableDays: {
    title: "Unavailable days",
    body: "No one can book you on these days. If your AI agent is on, it still takes brand calls.",
    allDay: "Unavailable all day",
    removeLabel: (label: string) => `Remove ${label}`,
    addLabel: "Add unavailable days",
  },
  rules: {
    title: "Booking rules",
    body: "Recommended settings — most creators keep these.",
    bufferMinutes: {
      label: "Break between calls",
      format: (minutes: number) =>
        minutes === 0 ? "No break" : `${minutes} min`,
    },
    noticeHours: {
      label: "Notice before a booking",
      format: (hours: number) => `${hours} ${hours === 1 ? "hour" : "hours"}`,
    },
    horizonDays: {
      label: "Book up to",
      format: (days: number) => `${days} days ahead`,
    },
    resetLabel: "Reset to recommended",
  },
  barter: {
    title: "Barter collaborations",
    body: "Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.",
    status: "Available to you — under 10,000 Instagram followers",
    note: "AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.",
  },
  bookingLink: {
    label: "Your booking page",
    /** Shown as "creator.link/username"; copied with the https:// prefix. */
    display: (username: string) => `creator.link/${username}`,
    url: (username: string) => `https://creator.link/${username}`,
    copyLabel: "Copy",
    copiedLabel: "Copied",
    openLabel: "Open",
  },
} as const;

export const ADD_HOURS_CONTENT = {
  startLabel: (day: string) => `${day} start time`,
  endLabel: (day: string) => `${day} end time`,
  separator: "–",
  confirmLabel: (day: string) => `Add these hours to ${day}`,
  cancelLabel: "Cancel",
  inUse: "In use",
  footnote: "Times already in your hours are greyed out.",
  dayFull: (day: string) => `${day} has no free time left to add`,
} as const;

export const COPY_HOURS_CONTENT = {
  title: (day: string) => `Copy ${day}’s hours to`,
  rangeSeparator: ", ",
  turnsOn: "Turns it on",
  sameHours: "Same hours",
  dayShort: {
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    sun: "Sun",
  },
  /** "Mon, Wed, Thu and Fri already have these hours — nothing to copy there." */
  alreadyMatch: (days: string[]) => {
    const list =
      days.length > 1
        ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}`
        : days[0];
    return `${list} already ${days.length > 1 ? "have" : "has"} these hours — nothing to copy there.`;
  },
  footnote: "Replaces the hours on the days you pick.",
  cancelLabel: "Cancel",
  /** One day is named ("Copy to Saturday"); more are counted ("Copy to 4 days"). */
  confirmLabel: (days: string[]) =>
    days.length === 1 ? `Copy to ${days[0]}` : `Copy to ${days.length} days`,
  nothingToCopy: (day: string) => `${day} has no hours to copy`,
} as const;

export const UNAVAILABLE_DAYS_MODAL_CONTENT = {
  title: "Add unavailable days",
  body: "Pick the days you’re not available. No one can book you on these days.",
  closeLabel: "Close",
  previousMonthLabel: "Previous month",
  nextMonthLabel: "Next month",
  weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  /** "Oct 15–18 is already unavailable (Travelling)" */
  alreadyOff: (span: string, label: string) =>
    `${span} is already unavailable (${label})`,
  dayStatus: { past: "past", off: "already unavailable", selected: "selected" },
  /** "Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable" */
  summary: (range: string, days: number) =>
    `${range} · ${days} ${days === 1 ? "day" : "days"} unavailable`,
  rangeSeparator: " – ",
  pickPrompt: "Pick a day, then the last day you’re away.",
  noteLabel: "Note for yourself (optional)",
  notePlaceholder: "e.g. Travelling",
  /** Used when the note is left empty. */
  defaultLabel: "Time off",
  affectedTitle: (count: number, days: number) =>
    `${count} booked ${count === 1 ? "call falls" : "calls fall"} on ${days === 1 ? "this day" : "these days"}`,
  callKinds: { voice: "Voice", video: "Video" },
  /** "Wed, Oct 21 · 6:00 PM · Voice" */
  callDetail: (day: string, time: string, kind: string) =>
    `${day} · ${time} · ${kind}`,
  affectedBody:
    "These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.",
  cancelLabel: "Cancel",
  confirmLabel: "Add unavailable days",
} as const;

/** C41/C42 — unsaved availability edits when leaving the page or switching tab. */
export const UNSAVED_CHANGES_CONTENT = {
  title: "Save changes to availability?",
  /** What was edited; "availability" when it’s more than one thing. `plural` picks them/it. */
  parts: {
    weekly: { label: "weekly hours", plural: true },
    overrides: { label: "unavailable days", plural: true },
    rules: { label: "booking rules", plural: true },
    timezone: { label: "time zone", plural: false },
    several: { label: "availability", plural: false },
  },
  discardLabel: "Discard",
  savingLabel: "Saving…",
  leave: {
    body: (part: string) =>
      `You changed your ${part}. If you leave now, these changes won’t be saved.`,
    saveLabel: "Save and leave",
    keepLabel: "Keep editing",
  },
  switchTab: {
    body: (part: string, plural: boolean, tab: string) =>
      `You changed your ${part}. Save ${plural ? "them" : "it"} before you switch to ${tab}, or ${plural ? "they’ll" : "it’ll"} be lost.`,
    saveLabel: "Save availability",
    keepLabel: (tab: string) => `Stay on ${tab}`,
  },
} as const;

/** C41/C42 — the Availability & pricing tabs. */
export const AVAILABILITY_TABS_CONTENT = {
  label: "Availability and pricing",
  availability: "Availability",
  pricing: "Pricing",
  pricingPanel: {
    title: "Pricing",
    body: "Set what fans and brands pay for each call.",
    comingSoon:
      "Call pricing is on its way — your current prices stay as they are.",
  },
} as const;

/** C48 — Bookings for a creator who is set up: requests, upcoming calls and the next call. */
export const CALLS_CONTENT = {
  title: "Bookings",
  subtitle:
    "Manage 1:1 call requests from fans and brands, and your upcoming calls.",
  manageLabel: "Manage availability & Pricing",
  statsLabel: "Booking stats",
  statChange: (change: number) => `+${change}`,
  statChangeSuffix: "from last week",
  pastCallsLabel: "Past calls",
  kinds: { video: "Video", voice: "Voice" },
  /** "Video · 30 min" */
  kindDuration: (kind: string, minutes: number) => `${kind} · ${minutes} min`,
  requests: {
    title: "Needs your response",
    expiryNote: "Unanswered requests expire after 48h, or 2h before the call",
    respondIn: (left: string) => `Respond in ${left}`,
    /** C1 — "1 other request for this time · the first one you accept gets the slot" */
    slotConflict: (count: number) =>
      `${count} other ${count === 1 ? "request" : "requests"} for this time · the first one you accept gets the slot`,
    viewDetailsLabel: "View details",
    declineLabel: "Decline",
    acceptLabel: "Accept",
    /** Screen-reader names, so the repeated buttons say whose request they act on. */
    viewDetailsAria: (name: string) => `View details of ${name}’s request`,
    declineAria: (name: string) => `Decline ${name}’s request`,
    acceptAria: (name: string) => `Accept ${name}’s request`,
    /** C32 — the fan’s note, one line on the card (in full in the side panel) */
    quote: (message: string) => `"${message}"`,
  },
  /** C23/C32 — stat cards at the top of the right column */
  sideStats: {
    label: "Call summary",
    needsResponse: "Needs your response",
    needsSplit: (fans: number, brands: number) =>
      `${fans} from fans · ${brands} from brands`,
    upcomingWeek: "Upcoming this week",
    /** "Next: Today, 4:00 PM" */
    next: (day: string, time: string) => `Next: ${day}, ${time}`,
    today: "Today",
    noneNext: "Nothing booked yet",
    earned: (month: string) => `Earned from calls · ${month}`,
    earnedChange: (percent: number, previousMonth: string) =>
      `+${percent}% vs ${previousMonth}`,
  },
  /** C23 — View details side panel for a fan request */
  requestPanel: {
    closeLabel: "Close details",
    fanSince: (month: string) => `Fan since ${month}`,
    callLabel: "Call",
    callValue: (kind: string, minutes: number) =>
      `${kind} call · ${minutes} min`,
    whenLabel: "When",
    /** "Thu, Oct 8 · 4:00 – 4:30 PM IST" */
    whenValue: (day: string, range: string, zone: string) =>
      `${day} · ${range} ${zone}`,
    slotConflict: (count: number) =>
      `${count} other ${count === 1 ? "request" : "requests"} for this time — the first one you accept gets the slot`,
    paymentLabel: "Payment",
    paid: (amount: string) => `${amount} paid`,
    paymentNote: (firstName: string) =>
      `Held safely until you accept. Refunded to ${firstName} automatically if you decline.`,
    messageFrom: (firstName: string) => `Message from ${firstName}`,
    quote: (message: string) => `“${message}”`,
  },
  /** C36 — "Decline" on a fan request */
  decline: {
    title: (firstName: string) => `Decline ${firstName}’s request?`,
    /** "Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500" */
    summary: (
      day: string,
      time: string,
      kind: string,
      minutes: number,
      price: string,
    ) => `${day} · ${time} · ${kind} · ${minutes} min · ${price}`,
    closeLabel: "Close",
    reasonLabel: "Reason",
    reasons: {
      unavailable: "I’m not available then",
      notOffered: "Not something I offer",
      fullyBooked: "Fully booked this week",
      other: "Other",
    },
    messageLabel: (firstName: string) => `Message for ${firstName}`,
    optional: "(optional)",
    messageHint: (firstName: string) =>
      `${firstName} will see this. A short note on why helps.`,
    messagePlaceholder: (firstName: string) =>
      `e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`,
    messageMax: 300,
    counter: (used: number, max: number) => `${used} / ${max}`,
    sendLinkLabel: (firstName: string) =>
      `Send my booking link so ${firstName} can pick another time`,
    sendLinkHint: "They’ll see your open times for the next 30 days.",
    /** Worded without a pronoun — we don’t know the fan’s. */
    refundNote: (firstName: string, amount: string) =>
      `${firstName} gets ${amount} back automatically. The slot opens up for others.`,
    cancelLabel: "Cancel",
    confirmLabel: "Decline request",
    undoLabel: "Undo",
    /** C32 */
    toast: (firstName: string, amount: string) =>
      `Request declined · ${firstName} is refunded ${amount}`,
  },
  upcoming: {
    title: "Upcoming",
    todayTag: "Today",
    startsIn: (left: string) => `Starts in ${left}`,
    joinLabel: "Join",
    /** C50 — the call has started without the creator */
    liveLabel: "Live",
    joinNowLabel: "Join now",
    detailsLabel: "Details",
    joinAria: (name: string) => `Join the call with ${name}`,
    detailsAria: (name: string) => `Details of the call with ${name}`,
    moreAria: (name: string) => `More actions for the call with ${name}`,
    /** C49 */
    cancelAllLabel: "Cancel all upcoming calls",
    /** After "Cancel all upcoming calls" — every fan is refunded */
    cancelAllToast: (count: number) =>
      `${count} upcoming ${count === 1 ? "call" : "calls"} cancelled · fans are refunded`,
    /** "4:00 – 4:30 PM · Video · 30 min · ₹1,500" */
    meta: (time: string, kind: string, minutes: number, price: string) =>
      `${time} · ${kind} · ${minutes} min · ${price}`,
  },
  nextCall: {
    chip: "Next call",
    in: (left: string) => `in ${left}`,
    today: "Today",
    /** "Today · 4:00 PM · Video · 30 min" */
    meta: (day: string, time: string, kind: string, minutes: number) =>
      `${day} · ${time} · ${kind} · ${minutes} min`,
    joinLabel: "Join call",
    opensAt: (time: string) => `Opens at ${time}`,
    lobbyHint: (firstName: string) =>
      `Check your camera and mic in the lobby before ${firstName} joins.`,
    waitHint: "You can join 10 minutes before the call.",
    /** C50 — the call has started and the creator hasn’t joined */
    liveChip: "Live now",
    startedAgo: (ago: string | null) =>
      ago ? `Started ${ago} ago` : "Started just now",
    joinNowLabel: "Join now",
    waitingHint: (firstName: string) => `${firstName} is waiting for you.`,
  },
  /** C51 — on any dashboard page, 10 minutes before a call */
  reminder: {
    label: "Call reminder",
    /** "Starts in 10 min" — shown in capitals */
    startsIn: (minutes: number) => `Starts in ${minutes} min`,
    title: (firstName: string) => `Your call with ${firstName} is coming up`,
    /** "Kabir Singh · Video · 30 min" */
    meta: (name: string, kind: string, minutes: number) =>
      `${name} · ${kind} · ${minutes} min`,
    closeLabel: "Dismiss reminder",
    snoozeMinutes: 5,
    snoozeLabel: (minutes: number) => `Remind me in ${minutes} min`,
    lobbyLabel: "Open lobby",
    /** C51b — the call has started and the creator isn’t in it */
    liveLabel: "Live now",
    liveTitle: (firstName: string) =>
      `${firstName} is waiting — your call has started`,
    dismissLabel: "Dismiss",
    joinNowLabel: "Join now",
  },
  aiAgent: {
    body: "Your AI agent spoke with 2 brands — Zomato and Lenskart",
    viewAllLabel: "View all",
  },
} as const;
