"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  CalendarIcon,
  CaretLeftIcon,
  CaretRightIcon,
  WarningIcon,
  XIcon,
} from "@/components/icons";
import { DEMO_TODAY } from "@/constants/availability";
import { UNAVAILABLE_DAYS_MODAL_CONTENT } from "@/content/dashboard";
import { cx } from "@/lib/cx";
import {
  addDays,
  daysInclusive,
  daysInMonth,
  formatDayLong,
  formatDayShort,
  formatMonthTitle,
  formatShortSpan,
  isoDate,
  leadingBlanks,
  monthOf,
  shiftMonth,
  toIsoDate,
  type MonthRef,
} from "@/lib/dates";
import { formatTime } from "@/lib/time";
import type { DateOverride } from "@/types/availability";
import type { BookedCall } from "@/types/bookings";
import styles from "./UnavailableDaysModal.module.css";

const copy = UNAVAILABLE_DAYS_MODAL_CONTENT;
const NOTE_MAX_LENGTH = 40;
const DAYS_PER_WEEK = 7;

/** Keys that move the calendar focus, and by how many days. */
const KEY_STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -DAYS_PER_WEEK,
  ArrowDown: DAYS_PER_WEEK,
};

interface UnavailableDaysModalProps {
  overrides: DateOverride[];
  bookedCalls: readonly BookedCall[];
  onAdd: (override: DateOverride) => void;
  onClose: () => void;
}

/** C27 — pick a range of days off, with a warning for calls already booked on them. */
export function UnavailableDaysModal({
  overrides,
  bookedCalls,
  onAdd,
  onClose,
}: UnavailableDaysModalProps) {
  const titleId = useId();
  const monthId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  const [today] = useState(() => DEMO_TODAY ?? toIsoDate(new Date()));
  const [visible, setVisible] = useState<MonthRef>(() => monthOf(today));
  const [focusDate, setFocusDate] = useState(today);
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const last = end ?? start;
  const firstOfVisible = isoDate(visible.year, visible.month, 1);
  const lastOfVisible = isoDate(
    visible.year,
    visible.month,
    daysInMonth(visible),
  );
  const firstOfToday = isoDate(monthOf(today).year, monthOf(today).month, 1);
  const tabDate =
    focusDate >= firstOfVisible && focusDate <= lastOfVisible
      ? focusDate
      : firstOfVisible;

  const overrideOn = (date: string) =>
    overrides.find((item) => item.startDate <= date && item.endDate >= date);
  const isPast = (date: string) => date < today;
  const isUnavailable = (date: string) =>
    isPast(date) || overrideOn(date) !== undefined;

  const visibleOverrides = overrides.filter(
    (item) => item.startDate <= lastOfVisible && item.endDate >= firstOfVisible,
  );
  const affected =
    start && last
      ? bookedCalls
          .filter((call) => call.date >= start && call.date <= last)
          .slice()
          .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start)
      : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    gridRef.current
      ?.querySelector<HTMLButtonElement>('button[tabindex="0"]')
      ?.focus();
    return () => dialog.close();
  }, []);

  // After a keyboard move, follow the focus to the new day (possibly in another month).
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`button[data-date="${focusDate}"]`)
      ?.focus();
  }, [focusDate, visible]);

  function showMonth(by: number) {
    const next = shiftMonth(visible, by);
    setVisible(next);
    const first = isoDate(next.year, next.month, 1);
    setFocusDate(first < today ? today : first);
  }

  function pick(date: string) {
    setFocusDate(date);
    if (isUnavailable(date)) return;
    // Start a new range: nothing picked yet, a range already done, or a click before the start.
    if (!start || end || date < start) {
      setStart(date);
      setEnd(null);
      return;
    }
    // A range can't run across days that are already off — start again from here instead.
    const crossesOff = overrides.some(
      (item) => item.startDate <= date && item.endDate >= start,
    );
    if (crossesOff) {
      setStart(date);
      return;
    }
    setEnd(date);
  }

  function handleGridKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next: string | null = null;
    const offset =
      (Number(focusDate.slice(8)) - 1 + leadingBlanks(visible)) % DAYS_PER_WEEK;
    if (event.key in KEY_STEPS) next = addDays(focusDate, KEY_STEPS[event.key]);
    else if (event.key === "Home") next = addDays(focusDate, -offset);
    else if (event.key === "End")
      next = addDays(focusDate, DAYS_PER_WEEK - 1 - offset);
    else if (event.key === "PageUp")
      next = addDays(focusDate, -daysInMonth(shiftMonth(visible, -1)));
    else if (event.key === "PageDown")
      next = addDays(focusDate, daysInMonth(visible));
    if (!next) return;
    event.preventDefault();
    if (next < firstOfToday) next = firstOfToday;
    moveFocus.current = true;
    setFocusDate(next);
    setVisible(monthOf(next));
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    // The dialog box itself is padding-free, so a click that lands on it is a click on the scrim.
    if (event.target === dialogRef.current) onClose();
  }

  function handleConfirm() {
    if (!start || !last) return;
    onAdd({
      id: crypto.randomUUID(),
      label: note.trim() || copy.defaultLabel,
      startDate: start,
      endDate: last,
    });
  }

  const blanks = leadingBlanks(visible);
  const dayCount = start && last ? daysInclusive(start, last) : 0;
  const rangeLabel =
    start && last
      ? start === last
        ? formatDayShort(start)
        : `${formatDayShort(start)}${copy.rangeSeparator}${formatDayShort(last)}`
      : "";

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleDialogClick}
    >
      <div className={styles.card}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id={titleId} className={styles.title}>
              {copy.title}
            </h2>
            <p className={styles.body}>{copy.body}</p>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label={copy.closeLabel}
            onClick={onClose}
          >
            <XIcon className={styles.closeIcon} />
          </button>
        </header>

        <div className={styles.calendar}>
          <div className={styles.calendarHeader}>
            <button
              type="button"
              className={styles.monthNav}
              aria-label={copy.previousMonthLabel}
              disabled={firstOfVisible <= firstOfToday}
              onClick={() => showMonth(-1)}
            >
              <CaretLeftIcon className={styles.monthNavIcon} />
            </button>
            <h3 id={monthId} className={styles.month} aria-live="polite">
              {formatMonthTitle(visible)}
            </h3>
            <button
              type="button"
              className={styles.monthNav}
              aria-label={copy.nextMonthLabel}
              onClick={() => showMonth(1)}
            >
              <CaretRightIcon className={styles.monthNavIcon} />
            </button>
          </div>

          <div
            ref={gridRef}
            className={styles.grid}
            role="group"
            aria-labelledby={monthId}
            onKeyDown={handleGridKeyDown}
          >
            {copy.weekdays.map((weekday) => (
              <span key={weekday} className={styles.weekday} aria-hidden="true">
                {weekday}
              </span>
            ))}
            {Array.from({ length: blanks }, (_, index) => (
              <span key={`blank-${index}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth(visible) }, (_, index) => {
              const date = isoDate(visible.year, visible.month, index + 1);
              const past = isPast(date);
              const off = !past && overrideOn(date) !== undefined;
              const inRange =
                start !== null &&
                last !== null &&
                date >= start &&
                date <= last;
              const isStart = date === start;
              const isEnd = date === last;
              const status = past
                ? copy.dayStatus.past
                : off
                  ? copy.dayStatus.off
                  : inRange
                    ? copy.dayStatus.selected
                    : "";
              return (
                <button
                  key={date}
                  type="button"
                  data-date={date}
                  tabIndex={date === tabDate ? 0 : -1}
                  className={cx(
                    styles.day,
                    past && styles.dayPast,
                    off && styles.dayOff,
                    inRange && styles.dayInRange,
                    (isStart || isEnd) && styles.dayEdge,
                    isStart && styles.dayStart,
                    isEnd && styles.dayEnd,
                  )}
                  aria-label={
                    status
                      ? `${formatDayLong(date)}, ${status}`
                      : formatDayLong(date)
                  }
                  aria-pressed={inRange}
                  aria-disabled={past || off}
                  onClick={() => pick(date)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {visibleOverrides.length > 0 && (
            <ul className={styles.hints}>
              {visibleOverrides.map((item) => (
                <li key={item.id}>
                  {copy.alreadyOff(
                    formatShortSpan(item.startDate, item.endDate),
                    item.label,
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <p
          className={cx(styles.summary, !start && styles.summaryEmpty)}
          aria-live="polite"
        >
          <CalendarIcon className={styles.summaryIcon} />
          {start ? copy.summary(rangeLabel, dayCount) : copy.pickPrompt}
        </p>

        <label className={styles.note}>
          <span className={styles.noteLabel}>{copy.noteLabel}</span>
          <input
            type="text"
            className={styles.noteInput}
            value={note}
            maxLength={NOTE_MAX_LENGTH}
            placeholder={copy.notePlaceholder}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>

        {affected.length > 0 && (
          <section
            className={styles.affected}
            aria-labelledby={`${titleId}-affected`}
          >
            <h3 id={`${titleId}-affected`} className={styles.affectedTitle}>
              <WarningIcon className={styles.affectedIcon} />
              {copy.affectedTitle(affected.length, dayCount)}
            </h3>
            <ul className={styles.calls}>
              {affected.map((call) => (
                <li key={call.id} className={styles.call}>
                  <span className={styles.callName}>{call.name}</span>
                  <span className={styles.callDetail}>
                    {copy.callDetail(
                      formatDayShort(call.date),
                      formatTime(call.start),
                      copy.callKinds[call.kind],
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.affectedBody}>{copy.affectedBody}</p>
          </section>
        )}

        <footer className={styles.footer}>
          <button type="button" className={styles.cancel} onClick={onClose}>
            {copy.cancelLabel}
          </button>
          <button
            type="button"
            className={styles.confirm}
            disabled={!start}
            onClick={handleConfirm}
          >
            {copy.confirmLabel}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
