"use client";

import { useCallback, useState } from "react";
import { AddHoursRow } from "@/components/availability/AddHoursRow/AddHoursRow";
import { CopyHoursPopover } from "@/components/availability/CopyHoursPopover/CopyHoursPopover";
import { Panel } from "@/components/availability/Panel/Panel";
import { CheckIcon, ShieldIcon } from "@/components/icons";
import { DAY_IDS } from "@/constants/availability";
import {
  ADD_HOURS_CONTENT,
  AVAILABILITY_CONTENT,
  COPY_HOURS_CONTENT,
} from "@/content/dashboard";
import { cx } from "@/lib/cx";
import { suggestBlock } from "@/lib/schedule";
import { formatTimeRange } from "@/lib/time";
import type { DayId, TimeBlock, WeeklyHours } from "@/types/availability";
import styles from "./WeeklyHoursCard.module.css";

const copy = AVAILABILITY_CONTENT.weekly;

/** The day whose inline "Add hours" editor is open, and the block in it. */
export interface PendingBlock {
  day: DayId;
  block: TimeBlock;
}

interface WeeklyHoursCardProps {
  weekly: WeeklyHours;
  adding: PendingBlock | null;
  onAddingChange: (next: PendingBlock | null) => void;
  onToggleDay: (day: DayId) => void;
  onAddBlock: (day: DayId, block: TimeBlock) => void;
  /** Replaces the hours on `targets` with `source`'s hours. */
  onCopyDay: (source: DayId, targets: DayId[]) => void;
}

const addButtonId = (day: DayId) => `add-hours-${day}`;
const copyButtonId = (day: DayId) => `copy-hours-${day}`;

/** Card / Weekly hours — one row per day with its bookable time blocks. */
export function WeeklyHoursCard({
  weekly,
  adding,
  onAddingChange,
  onToggleDay,
  onAddBlock,
  onCopyDay,
}: WeeklyHoursCardProps) {
  // The day whose "Copy" popover is open.
  const [copying, setCopying] = useState<DayId | null>(null);

  const closeCopy = useCallback((returnFocus: boolean) => {
    setCopying((day) => {
      if (day && returnFocus)
        requestAnimationFrame(() =>
          document.getElementById(copyButtonId(day))?.focus(),
        );
      return null;
    });
  }, []);

  function closeEditor(day: DayId) {
    onAddingChange(null);
    // Return focus to that day's "+" once it is back in the DOM.
    requestAnimationFrame(() =>
      document.getElementById(addButtonId(day))?.focus(),
    );
  }

  return (
    <Panel title={copy.title} description={copy.body} size="lg">
      <ul className={styles.days}>
        {DAY_IDS.map((day) => {
          const schedule = weekly[day];
          const dayName = copy.days[day];
          const checkboxId = `day-${day}`;
          const available = schedule.enabled && schedule.blocks.length > 0;
          const suggestion = available ? suggestBlock(schedule.blocks) : null;
          const editing = adding?.day === day && schedule.enabled;

          return (
            <li
              key={day}
              className={cx(styles.day, !available && styles.dayOff)}
            >
              <span className={styles.checkbox}>
                <input
                  id={checkboxId}
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={schedule.enabled}
                  onChange={() => onToggleDay(day)}
                />
                <CheckIcon className={styles.checkIcon} aria-hidden="true" />
              </span>
              <label htmlFor={checkboxId} className={styles.dayName}>
                {dayName}
              </label>

              <div className={styles.blocks}>
                {available ? (
                  <>
                    {schedule.blocks.map((block) => {
                      const range = formatTimeRange(block.start, block.end);
                      return (
                        <button
                          key={`${block.start}-${block.end}`}
                          type="button"
                          className={styles.block}
                          aria-label={copy.editLabel(dayName, range)}
                        >
                          {range}
                        </button>
                      );
                    })}
                    {editing ? (
                      <AddHoursRow
                        dayName={dayName}
                        blocks={schedule.blocks}
                        value={adding.block}
                        onChange={(block) => onAddingChange({ day, block })}
                        onConfirm={(block) => {
                          onAddBlock(day, block);
                          closeEditor(day);
                        }}
                        onCancel={() => closeEditor(day)}
                      />
                    ) : (
                      <button
                        id={addButtonId(day)}
                        type="button"
                        className={styles.add}
                        aria-label={
                          suggestion
                            ? copy.addLabel(dayName)
                            : ADD_HOURS_CONTENT.dayFull(dayName)
                        }
                        disabled={!suggestion}
                        onClick={() =>
                          suggestion &&
                          onAddingChange({ day, block: suggestion })
                        }
                      >
                        {copy.addSymbol}
                      </button>
                    )}
                  </>
                ) : (
                  <span className={styles.unavailable}>{copy.unavailable}</span>
                )}
              </div>

              <div className={styles.copyAnchor}>
                <button
                  id={copyButtonId(day)}
                  type="button"
                  className={cx(
                    styles.copy,
                    copying === day && styles.copyActive,
                  )}
                  aria-label={
                    available
                      ? copy.copyAriaLabel(dayName)
                      : COPY_HOURS_CONTENT.nothingToCopy(dayName)
                  }
                  aria-haspopup="dialog"
                  aria-expanded={copying === day}
                  disabled={!available}
                  onClick={() =>
                    setCopying((current) => (current === day ? null : day))
                  }
                >
                  {copy.copyLabel}
                </button>
                {copying === day && available && (
                  <CopyHoursPopover
                    source={day}
                    weekly={weekly}
                    onClose={closeCopy}
                    onConfirm={(targets) => {
                      onCopyDay(day, targets);
                      closeCopy(true);
                    }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className={styles.note}>
        <ShieldIcon className={styles.noteIcon} aria-hidden="true" />
        {copy.note}
      </p>
    </Panel>
  );
}
