"use client";

import { useId, type FormEvent, type ReactNode } from "react";
import { AuthCardFormSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { BrandMark } from "@/components/auth/BrandMark/BrandMark";
import { FieldHeader } from "@/components/auth/FieldHeader/FieldHeader";
import { Button } from "@/components/ui/Button/Button";
import { AUTH_CONTENT } from "@/content/auth";

const { heading } = AUTH_CONTENT;

interface WelcomeFormProps {
  fieldLabel: string;
  /** Right-hand switch, e.g. "Use Mobile Number" / "Use Email". */
  switchAction: { label: string; href: string; icon: ReactNode };
  /** Renders the single input; receives the id the label points at. */
  renderField: (inputId: string) => ReactNode;
  /** Optional row under the field (e.g. the invalid-email error). */
  belowField?: ReactNode;
  submitLabel: string;
  canSubmit: boolean;
  onSubmit: () => void;
}

/**
 * "Section A" of the 3a Sign In / Sign Up card — brand mark, welcome heading,
 * one identifier field (email or mobile) and the primary action.
 */
export function WelcomeForm({
  fieldLabel,
  switchAction,
  renderField,
  belowField,
  submitLabel,
  canSubmit,
  onSubmit,
}: WelcomeFormProps) {
  const inputId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSubmit) onSubmit();
  }

  return (
    <AuthCardFormSection variant="primary" onSubmit={handleSubmit} noValidate>
      <BrandMark />
      <AuthHeading title={heading.title} subtitle={heading.subtitle} />
      <FieldHeader htmlFor={inputId} label={fieldLabel} action={switchAction} />
      {renderField(inputId)}
      {belowField}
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
