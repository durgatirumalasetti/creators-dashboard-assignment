import type {
  Availability,
  BookingRules,
  DayId,
  TimeBlock,
} from "@/types/availability";

export const DAY_IDS: readonly DayId[] = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
];

export const MINUTES_PER_DAY = 24 * 60;

/** Hours a day gets when it is switched on with no blocks yet. */
export const DEFAULT_DAY_BLOCK: TimeBlock = { start: 10 * 60, end: 18 * 60 };

export const RECOMMENDED_RULES: BookingRules = {
  bufferMinutes: 15,
  noticeHours: 24,
  horizonDays: 30,
};

export const RULE_OPTIONS = {
  bufferMinutes: [0, 5, 10, 15, 30, 45, 60],
  noticeHours: [1, 2, 4, 12, 24, 48, 72],
  horizonDays: [7, 14, 30, 60, 90],
} as const satisfies Record<keyof BookingRules, readonly number[]>;

export const TIMEZONES = [
  { id: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
  { id: "Asia/Dubai", label: "Asia/Dubai (GST)" },
  { id: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
  { id: "Europe/London", label: "Europe/London (GMT)" },
  { id: "America/New_York", label: "America/New_York (ET)" },
  { id: "America/Los_Angeles", label: "America/Los_Angeles (PT)" },
] as const;

const h = (hours: number) => hours * 60;

/** Starting point for a creator who has not saved yet — the values in the Figma frame. */
export const DEFAULT_AVAILABILITY: Availability = {
  timezone: "Asia/Kolkata",
  weekly: {
    mon: {
      enabled: true,
      blocks: [
        { start: h(10), end: h(13) },
        { start: h(15), end: h(18) },
      ],
    },
    tue: {
      enabled: true,
      blocks: [
        { start: h(10), end: h(13) },
        { start: h(14), end: h(18) },
      ],
    },
    wed: { enabled: true, blocks: [{ start: h(10), end: h(18) }] },
    thu: {
      enabled: true,
      blocks: [
        { start: h(11), end: h(13) },
        { start: h(14), end: h(18) },
      ],
    },
    fri: { enabled: true, blocks: [{ start: h(10), end: h(16) }] },
    sat: { enabled: true, blocks: [{ start: h(11), end: h(14) }] },
    sun: { enabled: false, blocks: [] },
  },
  overrides: [
    {
      id: "travelling",
      label: "Travelling",
      startDate: "2026-10-15",
      endDate: "2026-10-18",
    },
  ],
  rules: RECOMMENDED_RULES,
};

/**
 * The date the demo treats as today, so the calendar opens as in Figma C27 (October 2026,
 * days before the 12th greyed out). Set to null to use the real date.
 */
export const DEMO_TODAY: string | null = "2026-10-12";
