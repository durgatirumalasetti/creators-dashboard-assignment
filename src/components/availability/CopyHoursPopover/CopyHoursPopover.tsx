"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { CheckIcon } from "@/components/icons";
import { DAY_IDS } from "@/constants/availability";
import { AVAILABILITY_CONTENT, COPY_HOURS_CONTENT } from "@/content/dashboard";
import { cx } from "@/lib/cx";
import { defaultCopyTargets, hasSameHours } from "@/lib/schedule";
import { formatTimeRange } from "@/lib/time";
import type { DayId, WeeklyHours } from "@/types/availability";
import styles from "./CopyHoursPopover.module.css";

const copy = COPY_HOURS_CONTENT;
const dayNames = AVAILABILITY_CONTENT.weekly.days;

interface CopyHoursPopoverProps {
  source: DayId;
  weekly: WeeklyHours;
  onConfirm: (targets: DayId[]) => void;
  /** Closes without copying. `returnFocus` is false when focus already moved elsewhere. */
  onClose: (returnFocus: boolean) => void;
}

/** Popover / Copy hours — pick the days that get this day's hours. */
export function CopyHoursPopover({
  source,
  weekly,
  onConfirm,
  onClose,
}: CopyHoursPopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<DayId[]>(() =>
    defaultCopyTargets(weekly, source),
  );
  const [above, setAbove] = useState(false);
  const sourceName = dayNames[source];
  const others = DAY_IDS.filter((day) => day !== source);
  const matching = others.filter((day) => hasSameHours(weekly, source, day));

  // Open below the day; flip above when there is no room left in the window.
  useLayoutEffect(() => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect && rect.bottom > window.innerHeight && rect.top - rect.height > 0)
      setAbove(true);
  }, []);

  useEffect(() => {
    ref.current
      ?.querySelector<HTMLInputElement>("input:not(:disabled)")
      ?.focus();
    function handlePointerDown(event: PointerEvent) {
      const anchor = ref.current?.parentElement;
      if (anchor && !anchor.contains(event.target as Node)) onClose(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [onClose]);

  function toggle(day: DayId) {
    setTargets((current) =>
      current.includes(day)
        ? current.filter((d) => d !== day)
        : [...current, day],
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose(true);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    // Tabbing out of the popover closes it, like a menu.
    const next = event.relatedTarget as Node | null;
    if (next && !ref.current?.parentElement?.contains(next)) onClose(false);
  }

  const ordered = DAY_IDS.filter((day) => targets.includes(day));

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={copy.title(sourceName)}
      className={cx(styles.popover, above && styles.above)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <p className={styles.title}>{copy.title(sourceName)}</p>
      <p className={styles.summary}>
        {weekly[source].blocks
          .map((block) => formatTimeRange(block.start, block.end))
          .join(copy.rangeSeparator)}
      </p>
      {matching.length > 0 && (
        <p className={styles.note}>
          {copy.alreadyMatch(matching.map((day) => copy.dayShort[day]))}
        </p>
      )}

      <ul className={styles.options}>
        {others.map((day) => {
          const id = `copy-${source}-to-${day}`;
          const same = matching.includes(day);
          return (
            <li
              key={day}
              className={cx(styles.option, same && styles.optionSame)}
            >
              <span className={styles.checkbox}>
                <input
                  id={id}
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={same || targets.includes(day)}
                  disabled={same}
                  onChange={() => toggle(day)}
                />
                <CheckIcon className={styles.checkIcon} aria-hidden="true" />
              </span>
              <label htmlFor={id} className={styles.optionLabel}>
                {dayNames[day]}
              </label>
              {same ? (
                <span className={styles.hint}>{copy.sameHours}</span>
              ) : (
                !weekly[day].enabled && (
                  <span className={styles.hint}>{copy.turnsOn}</span>
                )
              )}
            </li>
          );
        })}
      </ul>

      <p className={styles.footnote}>{copy.footnote}</p>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancel}
          onClick={() => onClose(true)}
        >
          {copy.cancelLabel}
        </button>
        <button
          type="button"
          className={styles.confirm}
          disabled={ordered.length === 0}
          onClick={() => onConfirm(ordered)}
        >
          {copy.confirmLabel(ordered.map((day) => dayNames[day]))}
        </button>
      </div>
    </div>
  );
}
