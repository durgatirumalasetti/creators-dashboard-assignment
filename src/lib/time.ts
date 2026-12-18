const MINUTES_PER_HOUR = 60;
const HOURS_PER_HALF_DAY = 12;

function parts(minutes: number) {
  const hours24 = Math.floor(minutes / MINUTES_PER_HOUR) % 24;
  const meridiem = hours24 < HOURS_PER_HALF_DAY ? "AM" : "PM";
  const hours12 = hours24 % HOURS_PER_HALF_DAY || HOURS_PER_HALF_DAY;
  const mins = String(minutes % MINUTES_PER_HOUR).padStart(2, "0");
  return { clock: `${hours12}:${mins}`, meridiem };
}

/**
 * "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share AM/PM
 * (the shortened form used in the Figma frames).
 */
export function formatTimeRange(start: number, end: number): string {
  const from = parts(start);
  const to = parts(end);
  const fromLabel =
    from.meridiem === to.meridiem
      ? from.clock
      : `${from.clock} ${from.meridiem}`;
  return `${fromLabel} – ${to.clock} ${to.meridiem}`;
}

function parseDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00`);
}

/** { month: "OCT", days: "15–18" } — spans across months read "OCT 30–NOV 2". */
export function formatDateSpan(
  startDate: string,
  endDate: string,
): { month: string; days: string } {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  const month = (date: Date) =>
    date.toLocaleString("en", { month: "short" }).toUpperCase();
  if (startDate === endDate)
    return { month: month(start), days: String(start.getDate()) };
  if (start.getMonth() === end.getMonth()) {
    return { month: month(start), days: `${start.getDate()}–${end.getDate()}` };
  }
  return {
    month: month(start),
    days: `${start.getDate()}–${month(end)} ${end.getDate()}`,
  };
}

/** "7:00 PM" */
export function formatTime(minutes: number): string {
  const { clock, meridiem } = parts(minutes);
  return `${clock} ${meridiem}`;
}
