/** Calendar helpers for local dates stored as "YYYY-MM-DD" (they sort as strings). */

export interface MonthRef {
  year: number;
  /** 0 = January */
  month: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseIsoDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00`);
}

export function isoDate(year: number, month: number, day: number): string {
  return toIsoDate(new Date(year, month, day));
}

export function addDays(date: string, days: number): string {
  const next = parseIsoDate(date);
  next.setDate(next.getDate() + days);
  return toIsoDate(next);
}

/** Days from `start` to `end`, counting both. */
export function daysInclusive(start: string, end: string): number {
  const ms = parseIsoDate(end).getTime() - parseIsoDate(start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

export function monthOf(date: string): MonthRef {
  const parsed = parseIsoDate(date);
  return { year: parsed.getFullYear(), month: parsed.getMonth() };
}

export function shiftMonth({ year, month }: MonthRef, by: number): MonthRef {
  const next = new Date(year, month + by, 1);
  return { year: next.getFullYear(), month: next.getMonth() };
}

export function daysInMonth({ year, month }: MonthRef): number {
  return new Date(year, month + 1, 0).getDate();
}

/** Empty cells before the 1st in a Monday-first week. */
export function leadingBlanks({ year, month }: MonthRef): number {
  return (new Date(year, month, 1).getDay() + 6) % 7;
}

/** "October 2026" */
export function formatMonthTitle({ year, month }: MonthRef): string {
  return new Date(year, month, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}

/** "Tue, Oct 20" */
export function formatDayShort(date: string): string {
  return parseIsoDate(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** "Tuesday, October 20, 2026" — for screen readers. */
export function formatDayLong(date: string): string {
  return parseIsoDate(date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** "Oct 15–18", "Oct 30–Nov 2", or "Oct 15" for a single day. */
export function formatShortSpan(start: string, end: string): string {
  const from = parseIsoDate(start);
  const to = parseIsoDate(end);
  const month = (date: Date) =>
    date.toLocaleString("en-US", { month: "short" });
  if (start === end) return `${month(from)} ${from.getDate()}`;
  if (
    from.getMonth() === to.getMonth() &&
    from.getFullYear() === to.getFullYear()
  ) {
    return `${month(from)} ${from.getDate()}–${to.getDate()}`;
  }
  return `${month(from)} ${from.getDate()}–${month(to)} ${to.getDate()}`;
}
