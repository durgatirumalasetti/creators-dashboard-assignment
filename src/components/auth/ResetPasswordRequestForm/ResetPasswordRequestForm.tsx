"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AuthCardFormSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { BackLink } from "@/components/auth/BackLink/BackLink";
import { EmailChip } from "@/components/auth/EmailChip/EmailChip";
import { Button } from "@/components/ui/Button/Button";
import { ROUTES, withEmail } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { requestPasswordReset } from "@/lib/api/auth";

const { common, resetPassword: copy } = AUTH_CONTENT;

interface ResetPasswordRequestFormProps {
  email: string;
}

/** "3b-recovery-1 — Reset your password": confirms the email, then sends the link. */
export function ResetPasswordRequestForm({
  email,
}: ResetPasswordRequestFormProps) {
  const router = useRouter();
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    setSending(true);
    try {
      await requestPasswordReset({ email });
      router.push(withEmail(ROUTES.forgotPasswordSent, email));
    } catch {
      setSending(false);
    }
  }

  return (
    <AuthCardFormSection variant="single" onSubmit={handleSubmit}>
      <BackLink
        href={withEmail(ROUTES.signInPassword, email)}
        label={common.backLabel}
      />

      <EmailChip
        email={email}
        editLabel={common.editLabel}
        editHref={withEmail(ROUTES.signIn, email)}
      />

      <AuthHeading variant="step" title={copy.title} subtitle={copy.subtitle} />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        disabled={sending}
      >
        {copy.submitLabel}
      </Button>
    </AuthCardFormSection>
  );
}
