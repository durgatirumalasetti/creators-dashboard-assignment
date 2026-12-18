export type DayId = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** Minutes after midnight, e.g. 600 = 10:00 AM. `end` is exclusive. */
export interface TimeBlock {
  start: number;
  end: number;
}

export interface DaySchedule {
  /** Unchecked days keep their blocks so re-checking restores them. */
  enabled: boolean;
  blocks: TimeBlock[];
}

export type WeeklyHours = Record<DayId, DaySchedule>;

/** Time off: no one can book between these dates (inclusive, YYYY-MM-DD). */
export interface DateOverride {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
}

export interface BookingRules {
  bufferMinutes: number;
  noticeHours: number;
  horizonDays: number;
}

export interface Availability {
  timezone: string;
  weekly: WeeklyHours;
  overrides: DateOverride[];
  rules: BookingRules;
}

export interface SaveAvailabilityRequest extends Availability {
  username: string;
}
