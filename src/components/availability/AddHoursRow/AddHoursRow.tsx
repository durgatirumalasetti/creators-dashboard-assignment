"use client";

import type { KeyboardEvent } from "react";
import {
  TimeSelect,
  type TimeOption,
} from "@/components/availability/TimeSelect/TimeSelect";
import { CheckIcon, XIcon } from "@/components/icons";
import { ADD_HOURS_CONTENT } from "@/content/dashboard";
import {
  END_TIMES,
  START_TIMES,
  TIME_STEP,
  fitEnd,
  isTimeInUse,
  isValidEnd,
  isValidStart,
} from "@/lib/schedule";
import { formatTime } from "@/lib/time";
import type { TimeBlock } from "@/types/availability";
import styles from "./AddHoursRow.module.css";

const copy = ADD_HOURS_CONTENT;

interface AddHoursRowProps {
  dayName: string;
  /** The day's existing blocks — their times are greyed out. */
  blocks: TimeBlock[];
  /** The block being edited — owned by the page so Save can include it. */
  value: TimeBlock;
  onChange: (block: TimeBlock) => void;
  onConfirm: (block: TimeBlock) => void;
  onCancel: () => void;
}

/** "New block (editing)" — start/end pickers with confirm and cancel. */
export function AddHoursRow({
  dayName,
  blocks,
  value,
  onChange,
  onConfirm,
  onCancel,
}: AddHoursRowProps) {
  const { start, end } = value;

  const startOptions: TimeOption[] = START_TIMES.map((time) => ({
    value: time,
    label: formatTime(time),
    disabled: !isValidStart(time, blocks),
    inUse: isTimeInUse(time, blocks),
  }));

  const endOptions: TimeOption[] = END_TIMES.filter((time) => time > start).map(
    (time) => ({
      value: time,
      label: formatTime(time),
      disabled: !isValidEnd(start, time, blocks),
      inUse: isTimeInUse(time, blocks),
    }),
  );

  function changeStart(next: number) {
    // Keep the same length where it fits, otherwise the longest that does.
    const preferred = next + (end - start);
    onChange({
      start: next,
      end: fitEnd(next, preferred, blocks) ?? next + TIME_STEP,
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel();
    }
  }

  return (
    <div
      className={styles.row}
      role="group"
      aria-label={copy.confirmLabel(dayName)}
      onKeyDown={handleKeyDown}
    >
      <TimeSelect
        label={copy.startLabel(dayName)}
        value={start}
        options={startOptions}
        onChange={changeStart}
        inUseLabel={copy.inUse}
        footnote={copy.footnote}
        autoOpen
      />
      <span className={styles.separator} aria-hidden="true">
        {copy.separator}
      </span>
      <TimeSelect
        label={copy.endLabel(dayName)}
        value={end}
        options={endOptions}
        onChange={(next) => onChange({ start, end: next })}
        inUseLabel={copy.inUse}
        footnote={copy.footnote}
      />
      <button
        type="button"
        className={styles.confirm}
        aria-label={copy.confirmLabel(dayName)}
        onClick={() => onConfirm({ start, end })}
      >
        <CheckIcon className={styles.confirmIcon} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={styles.cancel}
        aria-label={copy.cancelLabel}
        onClick={onCancel}
      >
        <XIcon className={styles.cancelIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
