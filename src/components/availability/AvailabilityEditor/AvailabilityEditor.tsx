"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { BarterCard } from "@/components/availability/BarterCard/BarterCard";
import { BookingLinkBar } from "@/components/availability/BookingLinkBar/BookingLinkBar";
import { BookingRulesCard } from "@/components/availability/BookingRulesCard/BookingRulesCard";
import { SelectChip } from "@/components/availability/SelectChip/SelectChip";
import {
  UnsavedChangesModal,
  type ChangedPart,
} from "@/components/availability/UnsavedChangesModal/UnsavedChangesModal";
import { UnavailableDaysCard } from "@/components/availability/UnavailableDaysCard/UnavailableDaysCard";
import {
  WeeklyHoursCard,
  type PendingBlock,
} from "@/components/availability/WeeklyHoursCard/WeeklyHoursCard";
import { ArrowLeftIcon, GlobeIcon } from "@/components/icons";
import { Toast } from "@/components/ui/Toast/Toast";
import { DEFAULT_DAY_BLOCK, TIMEZONES } from "@/constants/availability";
import { DEMO_BOOKED_CALLS } from "@/constants/bookings";
import { ROUTES } from "@/constants/routes";
import {
  AVAILABILITY_CONTENT,
  UNSAVED_CHANGES_CONTENT,
} from "@/content/dashboard";
import { cx } from "@/lib/cx";
import { saveAvailability } from "@/lib/api/availability";
import { insertBlock } from "@/lib/schedule";
import { useLeaveGuard } from "@/lib/useLeaveGuard";
import type { Availability, DayId, TimeBlock } from "@/types/availability";
import styles from "./AvailabilityEditor.module.css";

const copy = AVAILABILITY_CONTENT;
const unsavedCopy = UNSAVED_CHANGES_CONTENT;

/** Where the creator was heading when the unsaved-changes prompt (C41) stopped them. */
type Prompt = { kind: "leave"; href: string };

const same = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);

/** Which part of the page has unsaved edits, for the leave prompt. */
function changedPart(
  draft: Availability,
  saved: Availability,
  addingHours: boolean,
): ChangedPart {
  const parts: ChangedPart[] = [];
  if (addingHours || !same(draft.weekly, saved.weekly)) parts.push("weekly");
  if (!same(draft.overrides, saved.overrides)) parts.push("overrides");
  if (!same(draft.rules, saved.rules)) parts.push("rules");
  if (draft.timezone !== saved.timezone) parts.push("timezone");
  return parts.length === 1 ? parts[0] : "several";
}

interface AvailabilityEditorProps {
  username: string;
  initial: Availability;
}

/** C5 — Availability: weekly hours, time off, booking rules and barter status. */
export function AvailabilityEditor({
  username,
  initial,
}: AvailabilityEditorProps) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const router = useRouter();
  const hideToast = useCallback(() => setJustSaved(false), []);
  const [adding, setAdding] = useState<PendingBlock | null>(null);

  // A block still being edited counts as a change, so Save is on while adding hours.
  const dirty = adding !== null || !same(draft, saved);

  useLeaveGuard(dirty && !saving, (href) => setPrompt({ kind: "leave", href }));

  function update(patch: Partial<Availability>) {
    setDraft((current) => ({ ...current, ...patch }));
    setFailed(false);
    setJustSaved(false);
  }

  function toggleDay(day: DayId) {
    const schedule = draft.weekly[day];
    const enabled = !schedule.enabled;
    // A day switched on with no hours gets a starting block to edit.
    const blocks =
      enabled && schedule.blocks.length === 0
        ? [DEFAULT_DAY_BLOCK]
        : schedule.blocks;
    update({ weekly: { ...draft.weekly, [day]: { enabled, blocks } } });
  }

  function addBlock(day: DayId, block: TimeBlock) {
    const schedule = draft.weekly[day];
    update({
      weekly: {
        ...draft.weekly,
        [day]: { ...schedule, blocks: insertBlock(schedule.blocks, block) },
      },
    });
  }

  /** The draft with the block being edited (if any) added to its day. */
  function withPending(current: Availability): Availability {
    if (!adding || !current.weekly[adding.day].enabled) return current;
    const schedule = current.weekly[adding.day];
    return {
      ...current,
      weekly: {
        ...current.weekly,
        [adding.day]: {
          ...schedule,
          blocks: insertBlock(schedule.blocks, adding.block),
        },
      },
    };
  }

  function copyDay(source: DayId, targets: DayId[]) {
    const blocks = draft.weekly[source].blocks;
    const weekly = { ...draft.weekly };
    // Copying turns the picked days on and replaces their hours.
    for (const day of targets)
      weekly[day] = {
        enabled: true,
        blocks: blocks.map((block) => ({ ...block })),
      };
    update({ weekly });
    // An open "Add hours" editor on a day that was just replaced no longer applies.
    if (adding && targets.includes(adding.day)) setAdding(null);
  }

  /** Saves the draft (plus any block being added); resolves to whether it worked. */
  async function handleSave(): Promise<boolean> {
    const next = withPending(draft);
    setDraft(next);
    setAdding(null);
    setSaving(true);
    setFailed(false);
    setJustSaved(false);
    try {
      await saveAvailability({ username, ...next });
      setSaved(next);
      setJustSaved(true);
      return true;
    } catch {
      setFailed(true);
      return false;
    } finally {
      setSaving(false);
    }
  }

  /** Carries on with what the prompt held back. */
  function proceed(target: Prompt) {
    setPrompt(null);
    router.push(target.href);
  }

  function discardAndProceed(target: Prompt) {
    setDraft(saved);
    setAdding(null);
    setFailed(false);
    proceed(target);
  }

  async function saveAndProceed(target: Prompt) {
    if (await handleSave()) proceed(target);
    // On failure stay put; the error shows under the header.
    else setPrompt(null);
  }

  function promptText() {
    const part = unsavedCopy.parts[changedPart(draft, saved, adding !== null)];
    return {
      body: unsavedCopy.leave.body(part.label),
      save: unsavedCopy.leave.saveLabel,
      keep: unsavedCopy.leave.keepLabel,
    };
  }

  const promptCopy = prompt && promptText();

  return (
    <div className={styles.page}>
      <Link href={ROUTES.bookings} className={styles.back}>
        <ArrowLeftIcon className={styles.backIcon} aria-hidden="true" />
        {copy.backLabel}
      </Link>

      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.subtitle}>{copy.subtitle}</p>
        </div>
        <div className={styles.actions}>
          <SelectChip
            variant="outline"
            aria-label={copy.timezoneLabel}
            leadingIcon={<GlobeIcon />}
            value={draft.timezone}
            onChange={(event) => update({ timezone: event.target.value })}
          >
            {TIMEZONES.map((zone) => (
              <option key={zone.id} value={zone.id}>
                {zone.label}
              </option>
            ))}
          </SelectChip>
          <button
            type="button"
            className={cx(styles.save, saving && styles.saving)}
            onClick={() => void handleSave()}
            disabled={!dirty || saving}
            aria-busy={saving}
          >
            {saving ? copy.savingLabel : copy.saveLabel}
          </button>
        </div>
      </header>
      {failed && (
        <p className={styles.error} role="alert">
          {copy.saveError}
        </p>
      )}

      <div className={styles.body}>
        <div className={styles.main}>
          <WeeklyHoursCard
            weekly={draft.weekly}
            adding={adding}
            onAddingChange={setAdding}
            onToggleDay={toggleDay}
            onAddBlock={addBlock}
            onCopyDay={copyDay}
          />
        </div>
        <div className={styles.side}>
          <UnavailableDaysCard
            overrides={draft.overrides}
            bookedCalls={DEMO_BOOKED_CALLS}
            onAdd={(override) =>
              update({
                overrides: [...draft.overrides, override].sort((a, b) =>
                  a.startDate.localeCompare(b.startDate),
                ),
              })
            }
            onRemove={(id) =>
              update({
                overrides: draft.overrides.filter((item) => item.id !== id),
              })
            }
          />
          <BookingRulesCard
            rules={draft.rules}
            onChange={(rules) => update({ rules })}
          />
          <BarterCard />
        </div>
      </div>

      <BookingLinkBar username={username} />
      {prompt && promptCopy && (
        <UnsavedChangesModal
          body={promptCopy.body}
          saveLabel={promptCopy.save}
          keepLabel={promptCopy.keep}
          saving={saving}
          onDiscard={() => discardAndProceed(prompt)}
          onSave={() => void saveAndProceed(prompt)}
          onKeepEditing={() => setPrompt(null)}
        />
      )}
      <Toast
        message={justSaved ? copy.savedToast : null}
        onDismiss={hideToast}
      />
    </div>
  );
}
