import { DAY_IDS, MINUTES_PER_DAY } from "@/constants/availability";
import type { DayId, TimeBlock, WeeklyHours } from "@/types/availability";

/** Times in the pickers are offered every 30 minutes. */
export const TIME_STEP = 30;
/** A new block starts an hour after the day's last one and lasts up to 2 hours (Figma: 6 PM → 7–9 PM). */
const NEW_BLOCK_GAP = 60;
const NEW_BLOCK_LENGTH = 120;

export const START_TIMES = Array.from(
  { length: MINUTES_PER_DAY / TIME_STEP },
  (_, i) => i * TIME_STEP,
);
export const END_TIMES = START_TIMES.map((time) => time + TIME_STEP);

/**
 * A time is "in use" when it falls inside or on the edge of an existing block.
 * Edges count, so two blocks never touch (6:00 PM is in use after 3:00 – 6:00 PM).
 */
export function isTimeInUse(time: number, blocks: TimeBlock[]): boolean {
  return blocks.some((block) => time >= block.start && time <= block.end);
}

/** True when start–end overlaps or touches any existing block. */
function collides(start: number, end: number, blocks: TimeBlock[]): boolean {
  return blocks.some((block) => block.start <= end && block.end >= start);
}

export function isValidEnd(
  start: number,
  end: number,
  blocks: TimeBlock[],
): boolean {
  return end > start && end <= MINUTES_PER_DAY && !collides(start, end, blocks);
}

/** A start works if it is free and at least one end time fits after it. */
export function isValidStart(start: number, blocks: TimeBlock[]): boolean {
  return (
    !isTimeInUse(start, blocks) && isValidEnd(start, start + TIME_STEP, blocks)
  );
}

/** The longest valid end up to `preferredEnd`, or null when nothing fits. */
export function fitEnd(
  start: number,
  preferredEnd: number,
  blocks: TimeBlock[],
): number | null {
  for (
    let end = Math.min(preferredEnd, MINUTES_PER_DAY);
    end > start;
    end -= TIME_STEP
  ) {
    if (isValidEnd(start, end, blocks)) return end;
  }
  return null;
}

/** Where "+" opens: after the day's last block if there's room, else the first free slot. */
export function suggestBlock(blocks: TimeBlock[]): TimeBlock | null {
  const lastEnd = blocks.reduce(
    (latest, block) => Math.max(latest, block.end),
    0,
  );
  const preferredStart = blocks.length > 0 ? lastEnd + NEW_BLOCK_GAP : 9 * 60;
  const ordered = [
    ...START_TIMES.filter((time) => time >= preferredStart),
    ...START_TIMES.filter((time) => time < preferredStart),
  ];
  for (const start of ordered) {
    if (!isValidStart(start, blocks)) continue;
    const end = fitEnd(start, start + NEW_BLOCK_LENGTH, blocks);
    if (end !== null) return { start, end };
  }
  return null;
}

export function insertBlock(
  blocks: TimeBlock[],
  block: TimeBlock,
): TimeBlock[] {
  return [...blocks, block].sort((a, b) => a.start - b.start);
}

const WEEKEND: readonly DayId[] = ["sat", "sun"];

/** Whether `day` is on and already has exactly `source`'s hours — nothing to copy there. */
export function hasSameHours(
  weekly: WeeklyHours,
  source: DayId,
  day: DayId,
): boolean {
  const a = weekly[source].blocks;
  const b = weekly[day].blocks;
  return (
    weekly[day].enabled &&
    a.length === b.length &&
    a.every(
      (block, index) =>
        block.start === b[index].start && block.end === b[index].end,
    )
  );
}

/**
 * Days ticked when "Copy" opens: the other weekdays (or the other weekend day)
 * whose hours differ. If they all match already, the other days that are on and differ.
 */
export function defaultCopyTargets(
  weekly: WeeklyHours,
  source: DayId,
): DayId[] {
  const weekend = WEEKEND.includes(source);
  const differs = DAY_IDS.filter(
    (day) => day !== source && !hasSameHours(weekly, source, day),
  );
  const sameKind = differs.filter((day) => WEEKEND.includes(day) === weekend);
  return sameKind.length > 0
    ? sameKind
    : differs.filter((day) => weekly[day].enabled);
}
