"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, type ChangeEvent } from "react";
import { UserIcon } from "@/components/icons";
import { AVATAR_ACCEPT } from "@/constants/auth";
import { cx } from "@/lib/cx";
import styles from "./AvatarUpload.module.css";

interface AvatarUploadProps {
  file: File | null;
  onSelect: (file: File) => void;
  uploadLabel: string;
  changeLabel: string;
  replaceLabel: string;
  previewAlt: string;
  badge: string;
  /** Error state: red ring ("A profile photo is required"). */
  invalid?: boolean;
  /** id of the error message that describes the picker. */
  errorId?: string;
}

/**
 * Avatar Upload.
 * Empty (PRO-001): 90px Default avatar (person icon) with a "+" badge.
 * Photo (PRO-002): the cropped photo, no badge, "Replace Photo" link 6px below.
 * The avatar and the link both open the same file picker.
 */
export function AvatarUpload({
  file,
  onSelect,
  uploadLabel,
  changeLabel,
  replaceLabel,
  previewAlt,
  badge,
  invalid = false,
  errorId,
}: AvatarUploadProps) {
  const inputId = useId();
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (selected) onSelect(selected);
    // Allow re-selecting the same file later.
    event.target.value = "";
  }

  return (
    <div className={styles.group}>
      <label htmlFor={inputId} className={styles.upload}>
        <input
          id={inputId}
          type="file"
          accept={AVATAR_ACCEPT}
          className={styles.input}
          aria-label={previewUrl ? changeLabel : uploadLabel}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          onChange={handleChange}
        />
        <span
          className={cx(
            styles.avatar,
            previewUrl && styles.avatarPhoto,
            invalid && styles.avatarInvalid,
          )}
        >
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt={previewAlt}
              fill
              unoptimized
              className={styles.photo}
            />
          ) : (
            <UserIcon className={styles.icon} />
          )}
        </span>
        {!previewUrl && (
          <span className={styles.badge} aria-hidden="true">
            {badge}
          </span>
        )}
      </label>

      {previewUrl && (
        <label htmlFor={inputId} className={styles.replace} aria-hidden="true">
          {replaceLabel}
        </label>
      )}
    </div>
  );
}
