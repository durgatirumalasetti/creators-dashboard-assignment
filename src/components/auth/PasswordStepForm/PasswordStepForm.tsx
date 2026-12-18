"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { AuthCardFormSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { BackLink } from "@/components/auth/BackLink/BackLink";
import { EmailChip } from "@/components/auth/EmailChip/EmailChip";
import { Button } from "@/components/ui/Button/Button";
import { PasswordField } from "@/components/ui/PasswordField/PasswordField";
import { ROUTES, withEmail } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { useSubmitting } from "@/lib/useSubmitting";
import { cx } from "@/lib/cx";
import styles from "./PasswordStepForm.module.css";

const { common } = AUTH_CONTENT;

/** Result of a submit attempt: `true` = field should show its invalid state. */
export type PasswordSubmitResult = { invalid: boolean } | void;

interface PasswordStepFormProps {
  email: string;
  title: string;
  subtitle: string;
  placeholder: string;
  submitLabel: string;
  autoComplete: "current-password" | "new-password";
  /** Rendered under the field: "Forgot password?" row, requirements text… */
  belowField: (describedById: string, invalid: boolean) => ReactNode;
  /** When true, `belowField` content describes the input (aria-describedby). */
  describesField?: boolean;
  /** Gap between field and `belowField` — 8px (login) or 12px (create). */
  belowFieldGap: "sm" | "md";
  /** Error border: 1px (create) or 1.5px (incorrect password). */
  invalidEmphasis?: "default" | "strong";
  /** Create-password error keeps the CTA disabled until the field is edited; sign-in does not. */
  lockSubmitWhileInvalid?: boolean;
  onSubmit: (password: string) => Promise<PasswordSubmitResult>;
}

/**
 * Shared "email chip → heading → password → action" step used by
 * 3b (Existing Account) and 3c (New Account).
 */
export function PasswordStepForm({
  email,
  title,
  subtitle,
  placeholder,
  submitLabel,
  autoComplete,
  belowField,
  describesField = false,
  belowFieldGap,
  invalidEmphasis = "default",
  lockSubmitWhileInvalid = false,
  onSubmit,
}: PasswordStepFormProps) {
  const describedById = useId();
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useSubmitting();
  const [invalid, setInvalid] = useState(false);
  const canSubmit =
    password.length > 0 && !submitting && !(lockSubmitWhileInvalid && invalid);
  const backHref = withEmail(ROUTES.signIn, email);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    const result = await onSubmit(password);
    if (result) {
      setInvalid(result.invalid);
      setSubmitting(false);
    }
  }

  return (
    <AuthCardFormSection variant="single" onSubmit={handleSubmit} noValidate>
      <BackLink href={backHref} label={common.backLabel} />

      <EmailChip
        email={email}
        editLabel={common.editLabel}
        editHref={backHref}
      />

      <AuthHeading variant="step" title={title} subtitle={subtitle} />

      <div className={cx(styles.fieldGroup, styles[belowFieldGap])}>
        <PasswordField
          name="password"
          autoComplete={autoComplete}
          aria-label={placeholder}
          aria-describedby={describesField ? describedById : undefined}
          placeholder={placeholder}
          value={password}
          invalid={invalid}
          invalidEmphasis={invalidEmphasis}
          onChange={(event) => {
            setPassword(event.target.value);
            setInvalid(false);
          }}
          showLabel={common.showPassword}
          hideLabel={common.hidePassword}
        />
        {belowField(describedById, invalid)}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        disabled={!canSubmit}
      >
        {submitLabel}
      </Button>
    </AuthCardFormSection>
  );
}
