"use client";

import { AuthCardSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { BackLink } from "@/components/auth/BackLink/BackLink";
import { EmailChip } from "@/components/auth/EmailChip/EmailChip";
import { ResendPrompt } from "@/components/auth/ResendPrompt/ResendPrompt";
import { Button } from "@/components/ui/Button/Button";
import { ROUTES, withEmail } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";

const { common, checkInbox: copy } = AUTH_CONTENT;

interface CheckInboxCardProps {
  email: string;
}

/** "3b-recovery-2 — Check Your Inbox (ACC-006)". */
export function CheckInboxCard({ email }: CheckInboxCardProps) {
  const loginHref = withEmail(ROUTES.signInPassword, email);
  const backHref = withEmail(ROUTES.forgotPassword, email);

  return (
    <AuthCardSection variant="single">
      <BackLink href={backHref} label={common.backLabel} />

      <EmailChip
        email={email}
        editLabel={common.editLabel}
        editHref={withEmail(ROUTES.signIn, email)}
      />

      <AuthHeading
        variant="step"
        title={copy.title}
        subtitle={copy.subtitle(email)}
      />

      <Button href={loginHref} variant="primary" size="lg" fullWidth>
        {copy.backToLogin}
      </Button>

      <ResendPrompt
        prompt={copy.resendPrompt}
        actionLabel={copy.resendAction}
        // Figma prototype: "Resend link" → 3b-recovery-1 Reset Password (Request).
        href={backHref}
      />
    </AuthCardSection>
  );
}
