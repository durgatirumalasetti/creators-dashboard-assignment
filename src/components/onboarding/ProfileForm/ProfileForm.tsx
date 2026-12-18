"use client";

import { useCallback, useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSubmitting } from "@/lib/useSubmitting";
import { AuthCardFormSection } from "@/components/auth/AuthCard/AuthCard";
import { AvatarUpload } from "@/components/onboarding/AvatarUpload/AvatarUpload";
import { UsernameSuggestions } from "@/components/onboarding/UsernameSuggestions/UsernameSuggestions";
import { CropPhotoDialog } from "@/components/onboarding/CropPhotoDialog/CropPhotoDialog";
import { Button, type ButtonVariant } from "@/components/ui/Button/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage/ErrorMessage";
import { FormField } from "@/components/ui/FormField/FormField";
import { TextField } from "@/components/ui/TextField/TextField";
import { ROUTES, withUsername } from "@/constants/routes";
import { ONBOARDING_CONTENT } from "@/content/onboarding";
import { AuthApiError } from "@/lib/api/client";
import { createProfile } from "@/lib/api/profile";
import { isValidAvatarFile } from "@/lib/avatar";
import {
  isValidUsername,
  NAME_MAX_LENGTH,
  sanitizeUsername,
} from "@/lib/username";
import styles from "./ProfileForm.module.css";

const { profile: copy } = ONBOARDING_CONTENT;

type PhotoError = "required" | "invalid";

const PHOTO_ERROR = {
  required: { message: copy.avatar.requiredError, iconTone: "error" },
  invalid: { message: copy.avatar.invalidFileError, iconTone: "neutral" },
} as const;

/** 3f — Profile Completion (Creator) — PRO-001. */
export function ProfileForm() {
  const router = useRouter();
  const id = useId();
  const ids = {
    firstName: `${id}-first-name`,
    lastName: `${id}-last-name`,
    username: `${id}-username`,
    publicUrl: `${id}-public-url`,
    photoError: `${id}-photo-error`,
    usernameError: `${id}-username-error`,
  };

  const [photo, setPhoto] = useState<File | null>(null);
  const [avatarId, setAvatarId] = useState<string | null>(null);
  /** Freshly picked file waiting in the Crop Photo dialog. */
  const [pendingPhoto, setPendingPhoto] = useState<File | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameTaken, setUsernameTaken] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  /** required: Continue pressed without a photo · invalid: picked a non-PNG/JPG or >5MB file. */
  const [photoError, setPhotoError] = useState<PhotoError | null>(null);
  const [submitting, setSubmitting] = useSubmitting();

  const canSubmit =
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    isValidUsername(username) &&
    !submitting;

  // Always show a rejected pick (even over an existing photo), but only block
  // Continue while there is no usable photo.
  const showPhotoError = photoError !== null;
  const photoBlocked = showPhotoError && !photo;

  // PRO-002: accent once a photo is set · error frame: grey while the photo is missing
  const submitVariant: ButtonVariant = photo
    ? "accent"
    : photoBlocked
      ? "blocked"
      : "primary";

  function handlePhotoSelect(file: File) {
    if (!isValidAvatarFile(file)) {
      setPhotoError("invalid");
      return;
    }
    setPhotoError(null);
    setPendingPhoto(file);
  }

  const closeCrop = useCallback(() => setPendingPhoto(null), []);

  function handleCropSave(cropped: File, uploadedId: string) {
    setPhoto(cropped);
    setAvatarId(uploadedId);
    setPhotoError(null);
    setPendingPhoto(null);
  }

  function handleUsernameChange(value: string) {
    setUsername(sanitizeUsername(value));
    setUsernameTaken(false);
    setSuggestions([]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    if (!photo) {
      setPhotoError("required");
      return;
    }

    setSubmitting(true);
    try {
      await createProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username,
        avatarId: avatarId ?? undefined,
      });
      router.push(withUsername(ROUTES.creatorWebsite, username));
    } catch (error) {
      const taken =
        error instanceof AuthApiError && error.code === "USERNAME_TAKEN";
      setUsernameTaken(taken);
      setSuggestions(taken ? (error.response?.suggestions ?? []) : []);
      setSubmitting(false);
    }
  }

  return (
    <AuthCardFormSection variant="compact" onSubmit={handleSubmit}>
      <div className={styles.heading}>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.subtitle}>{copy.subtitle}</p>
      </div>

      <AvatarUpload
        file={photo}
        onSelect={handlePhotoSelect}
        uploadLabel={copy.avatar.uploadLabel}
        changeLabel={copy.avatar.changeLabel}
        replaceLabel={copy.avatar.replaceLabel}
        previewAlt={copy.avatar.previewAlt}
        badge={copy.avatar.badge}
        invalid={showPhotoError}
        errorId={ids.photoError}
      />

      {showPhotoError && (
        <ErrorMessage
          id={ids.photoError}
          iconTone={PHOTO_ERROR[photoError].iconTone}
        >
          {PHOTO_ERROR[photoError].message}
        </ErrorMessage>
      )}

      <div className={styles.nameRow}>
        <FormField htmlFor={ids.firstName} label={copy.firstName.label}>
          <TextField
            id={ids.firstName}
            typeface="base"
            name="firstName"
            autoComplete="given-name"
            maxLength={NAME_MAX_LENGTH}
            placeholder={copy.firstName.placeholder}
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
          />
        </FormField>
        <FormField htmlFor={ids.lastName} label={copy.lastName.label}>
          <TextField
            id={ids.lastName}
            typeface="base"
            name="lastName"
            autoComplete="family-name"
            maxLength={NAME_MAX_LENGTH}
            placeholder={copy.lastName.placeholder}
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
          />
        </FormField>
      </div>

      <div className={styles.fullRow}>
        <FormField htmlFor={ids.username} label={copy.username.label}>
          <TextField
            id={ids.username}
            typeface="base"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={copy.username.placeholder}
            value={username}
            invalid={usernameTaken}
            invalidEmphasis="strong"
            aria-describedby={
              usernameTaken
                ? `${ids.usernameError} ${ids.publicUrl}`
                : ids.publicUrl
            }
            onChange={(event) => handleUsernameChange(event.target.value)}
          />
          {usernameTaken && (
            <>
              <ErrorMessage
                id={ids.usernameError}
                variant="field"
                iconTone="neutral"
              >
                {copy.username.takenError}
              </ErrorMessage>
              <UsernameSuggestions
                label={copy.username.suggestionsLabel}
                groupLabel={copy.username.suggestionsGroupLabel}
                suggestions={suggestions}
                getChipLabel={copy.username.useSuggestion}
                onPick={handleUsernameChange}
              />
            </>
          )}
        </FormField>
      </div>

      <p id={ids.publicUrl} className={styles.publicUrl}>
        {copy.publicUrl(username)}
      </p>

      <Button
        type="submit"
        variant={submitVariant}
        size="lg"
        typeface="base"
        fullWidth
        disabled={!canSubmit || photoBlocked}
      >
        {copy.submitLabel}
      </Button>

      {pendingPhoto && (
        <CropPhotoDialog
          file={pendingPhoto}
          onSave={handleCropSave}
          onCancel={closeCrop}
        />
      )}
    </AuthCardFormSection>
  );
}
