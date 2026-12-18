"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { WelcomeForm } from "@/components/auth/WelcomeForm/WelcomeForm";
import { DeviceMobileIcon } from "@/components/icons";
import { ErrorMessage } from "@/components/ui/ErrorMessage/ErrorMessage";
import { TextField } from "@/components/ui/TextField/TextField";
import { ROUTES, withEmail } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { useSubmitting } from "@/lib/useSubmitting";
import { AuthApiError, checkEmail } from "@/lib/api/auth";
import { isValidEmail } from "@/lib/validation";

const { email: copy } = AUTH_CONTENT;

interface EmailSignInFormProps {
  initialEmail?: string;
}

/** 3a — Sign In or Sign Up (email). The API decides sign-in vs sign-up. */
export function EmailSignInForm({ initialEmail = "" }: EmailSignInFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [submitting, setSubmitting] = useSubmitting();
  const [invalid, setInvalid] = useState(false);
  const errorId = useId();

  async function handleSubmit() {
    const trimmed = email.trim();
    // Error (Invalid Email): the button stays live; validation runs on submit.
    if (!isValidEmail(trimmed)) {
      setInvalid(true);
      return;
    }
    setSubmitting(true);
    try {
      const { exists } = await checkEmail(trimmed);
      router.push(
        withEmail(
          exists ? ROUTES.signInPassword : ROUTES.signUpPassword,
          trimmed,
        ),
      );
    } catch (error) {
      setInvalid(
        error instanceof AuthApiError && error.code === "INVALID_EMAIL",
      );
      setSubmitting(false);
    }
  }

  return (
    <WelcomeForm
      fieldLabel={copy.label}
      switchAction={{
        label: copy.useMobileLabel,
        href: ROUTES.signInPhone,
        icon: <DeviceMobileIcon />,
      }}
      renderField={(inputId) => (
        <TextField
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder={copy.placeholder}
          value={email}
          invalid={invalid}
          invalidEmphasis="strong"
          aria-describedby={invalid ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setInvalid(false);
          }}
        />
      )}
      belowField={
        invalid && (
          <ErrorMessage id={errorId} variant="field" iconTone="neutral">
            {copy.invalidEmailError}
          </ErrorMessage>
        )
      }
      submitLabel={copy.submitLabel}
      canSubmit={email.trim().length > 0 && !submitting}
      onSubmit={handleSubmit}
    />
  );
}
