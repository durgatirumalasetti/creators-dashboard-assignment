import {
  JOIN_WINDOW_MINUTES,
  REQUEST_CUTOFF_MINUTES,
  REQUEST_EXPIRY_MINUTES,
} from "@/constants/bookings";
import { parseIsoDate } from "@/lib/dates";
import type { CallRequest, LocalMoment, UpcomingCall } from "@/types/bookings";

const MINUTES_PER_DAY = 24 * 60;
const MS_PER_MINUTE = 60_000;

/** Minutes since the epoch for a local date + time — only used for differences. */
function absolute(date: string, minutes: number): number {
  const [year, month, day] = date.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / MS_PER_MINUTE + minutes;
}

export function nowMoment(): LocalMoment {
  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
  return { date, minutes: now.getHours() * 60 + now.getMinutes() };
}

/** Minutes from `now` until the call starts (negative once it has started). */
export function minutesUntil(
  now: LocalMoment,
  call: Pick<UpcomingCall, "date" | "start">,
): number {
  return absolute(call.date, call.start) - absolute(now.date, now.minutes);
}

/** Minutes left to answer a request: 48h after it was made, or 2h before the call — whichever is sooner. */
export function minutesToRespond(
  now: LocalMoment,
  request: CallRequest,
): number {
  const expiry = Math.min(
    absolute(request.requestedAt.date, request.requestedAt.minutes) +
      REQUEST_EXPIRY_MINUTES,
    absolute(request.date, request.start) - REQUEST_CUTOFF_MINUTES,
  );
  return expiry - absolute(now.date, now.minutes);
}

export function isJoinOpen(now: LocalMoment, call: UpcomingCall): boolean {
  const until = minutesUntil(now, call);
  return until <= JOIN_WINDOW_MINUTES && until > -call.duration;
}

/** The call has started and hasn’t ended — the creator should be in it now (C50). */
export function isLive(now: LocalMoment, call: UpcomingCall): boolean {
  const until = minutesUntil(now, call);
  return until <= 0 && until > -call.duration;
}

/** `moment` moved forward by whole minutes, rolling over midnight. */
export function addMinutes(moment: LocalMoment, minutes: number): LocalMoment {
  const at = new Date(
    absolute(moment.date, moment.minutes + minutes) * MS_PER_MINUTE,
  );
  const date = [at.getUTCFullYear(), at.getUTCMonth() + 1, at.getUTCDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
  return { date, minutes: at.getUTCHours() * 60 + at.getUTCMinutes() };
}

/** "16:02" → 962; null for anything else. Used by the ?at= preview. */
export function parseClock(value: string | undefined): number | null {
  const match = value?.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** The next call that hasn't ended yet. */
export function nextCall(
  now: LocalMoment,
  calls: readonly UpcomingCall[],
): UpcomingCall | undefined {
  return calls.find((call) => minutesUntil(now, call) > -call.duration);
}

/** "8 min", "2h 15m", "2d 3h" */
export function formatDuration(minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  if (total < 60) return `${total} min`;
  if (total < MINUTES_PER_DAY) {
    const rest = total % 60;
    return rest ? `${Math.floor(total / 60)}h ${rest}m` : `${total / 60}h`;
  }
  const hours = Math.floor((total % MINUTES_PER_DAY) / 60);
  return hours
    ? `${Math.floor(total / MINUTES_PER_DAY)}d ${hours}h`
    : `${Math.floor(total / MINUTES_PER_DAY)}d`;
}

/** Whole hours left, as on the request chips ("22h"); minutes under an hour. */
export function formatHoursLeft(minutes: number): string {
  return minutes >= 60
    ? `${Math.floor(minutes / 60)}h`
    : `${Math.max(0, Math.floor(minutes))} min`;
}

const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** "₹1,500" (Indian digit grouping: ₹1,50,000) */
export function formatInr(amount: number): string {
  return `₹${rupees.format(amount)}`;
}

/** Both dates fall in the same Monday–Sunday week. */
export function isSameWeek(a: string, b: string): boolean {
  const monday = (iso: string) => {
    const date = parseIsoDate(iso);
    date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
    return date.toDateString();
  };
  return monday(a) === monday(b);
}

/** "Wed" */
export function weekdayShort(isoDate: string): string {
  return parseIsoDate(isoDate).toLocaleDateString("en-US", {
    weekday: "short",
  });
}

/** 3 → "03" (C32 stat cards) */
export function padCount(count: number): string {
  return String(count).padStart(2, "0");
}

/** "2026-08" → "Aug 2026" */
export function formatMonthYear(month: string): string {
  return parseIsoDate(`${month}-01`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

/** "Asia/Kolkata" → "IST" (falls back to the GMT offset where there is no short name). */
export function timeZoneShortName(timeZone: string): string {
  try {
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone,
      timeZoneName: "short",
    }).formatToParts(new Date());
    return (
      parts.find((part) => part.type === "timeZoneName")?.value ?? timeZone
    );
  } catch {
    return timeZone;
  }
}

/** "WED", or null for today. */
export function weekdayTag(now: LocalMoment, date: string): string | null {
  if (date === now.date) return null;
  return parseIsoDate(date)
    .toLocaleDateString("en-US", { weekday: "short" })
    .toUpperCase();
}

export function dayOfMonth(date: string): number {
  return parseIsoDate(date).getDate();
}

export function sortCalls<T extends Pick<UpcomingCall, "date" | "start">>(
  calls: readonly T[],
): T[] {
  return calls
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
}
