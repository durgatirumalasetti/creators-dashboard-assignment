"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type SyntheticEvent,
} from "react";
import { UNSAVED_CHANGES_CONTENT } from "@/content/dashboard";
import styles from "./UnsavedChangesModal.module.css";

const copy = UNSAVED_CHANGES_CONTENT;

export type ChangedPart = keyof typeof copy.parts;

interface UnsavedChangesModalProps {
  body: string;
  saveLabel: string;
  keepLabel: string;
  saving: boolean;
  onDiscard: () => void;
  onSave: () => void;
  onKeepEditing: () => void;
}

/**
 * C41/C42 — asked when the creator leaves Availability (or switches tab) with edits that aren't saved.
 * Esc and the scrim mean "keep editing", so neither can throw edits away.
 */
export function UnsavedChangesModal({
  body,
  saveLabel,
  keepLabel,
  saving,
  onDiscard,
  onSave,
  onKeepEditing,
}: UnsavedChangesModalProps) {
  const titleId = useId();
  const bodyId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const saveRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // Start on the safe, expected choice rather than on Discard.
    saveRef.current?.focus();
    return () => dialog.close();
  }, []);

  function keepEditing(event: SyntheticEvent) {
    event.preventDefault();
    if (!saving) onKeepEditing();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onCancel={keepEditing}
      onClick={(event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) keepEditing(event);
      }}
    >
      <div className={styles.card}>
        <h2 id={titleId} className={styles.title}>
          {copy.title}
        </h2>
        <p id={bodyId} className={styles.body}>
          {body}
        </p>
        <div className={styles.footer}>
          <button
            type="button"
            className={styles.discard}
            onClick={onDiscard}
            disabled={saving}
          >
            {copy.discardLabel}
          </button>
          <button
            ref={saveRef}
            type="button"
            className={styles.save}
            // aria-disabled (not disabled) so keyboard focus stays here while saving.
            onClick={() => {
              if (!saving) onSave();
            }}
            aria-disabled={saving}
            aria-busy={saving}
          >
            {saving ? copy.savingLabel : saveLabel}
          </button>
        </div>
        <button
          type="button"
          className={styles.keep}
          onClick={onKeepEditing}
          disabled={saving}
        >
          {keepLabel}
        </button>
      </div>
    </dialog>
  );
}
