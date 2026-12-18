"use client";

import { useRef, useState } from "react";
import { Panel } from "@/components/availability/Panel/Panel";
import { UnavailableDaysModal } from "@/components/availability/UnavailableDaysModal/UnavailableDaysModal";
import { XIcon } from "@/components/icons";
import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import { formatDateSpan } from "@/lib/time";
import type { DateOverride } from "@/types/availability";
import type { BookedCall } from "@/types/bookings";
import styles from "./UnavailableDaysCard.module.css";

const copy = AVAILABILITY_CONTENT.unavailableDays;

interface UnavailableDaysCardProps {
  overrides: DateOverride[];
  bookedCalls: readonly BookedCall[];
  onAdd: (override: DateOverride) => void;
  onRemove: (id: string) => void;
}

/** Card / Unavailable days — time off that blocks every booking. */
export function UnavailableDaysCard({
  overrides,
  bookedCalls,
  onAdd,
  onRemove,
}: UnavailableDaysCardProps) {
  const [open, setOpen] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    // The modal unmounts, so hand focus back to the button that opened it.
    requestAnimationFrame(() => addRef.current?.focus());
  }

  return (
    <Panel title={copy.title} description={copy.body}>
      {overrides.length > 0 && (
        <ul className={styles.list}>
          {overrides.map((override) => {
            const span = formatDateSpan(override.startDate, override.endDate);
            return (
              <li key={override.id} className={styles.override}>
                <span className={styles.date}>
                  <span className={styles.month}>{span.month}</span>
                  <span className={styles.days}>{span.days}</span>
                </span>
                <span className={styles.text}>
                  <span className={styles.label}>{override.label}</span>
                  <span className={styles.detail}>{copy.allDay}</span>
                </span>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={copy.removeLabel(override.label)}
                  onClick={() => onRemove(override.id)}
                >
                  <XIcon className={styles.removeIcon} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <button
        ref={addRef}
        type="button"
        className={styles.add}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {copy.addLabel}
      </button>
      {open && (
        <UnavailableDaysModal
          overrides={overrides}
          bookedCalls={bookedCalls}
          onAdd={(override) => {
            onAdd(override);
            close();
          }}
          onClose={close}
        />
      )}
    </Panel>
  );
}
