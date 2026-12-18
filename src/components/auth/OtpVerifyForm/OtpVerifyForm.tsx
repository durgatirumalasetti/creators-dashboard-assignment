"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AuthCardFormSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { BackLink } from "@/components/auth/BackLink/BackLink";
import { ResendCountdown } from "@/components/auth/ResendCountdown/ResendCountdown";
import { Button } from "@/components/ui/Button/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage/ErrorMessage";
import { OtpInput } from "@/components/ui/OtpInput/OtpInput";
import { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } from "@/constants/auth";
import { ROUTES, withPhone } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { sendOtp, verifyOtp } from "@/lib/api/auth";
import { formatPhoneInput } from "@/lib/phone";
import { useSubmitting } from "@/lib/useSubmitting";

const { common, verifyCode: copy } = AUTH_CONTENT;

interface OtpVerifyFormProps {
  /** E.164 number the code was sent to, e.g. "+919876543210". */
  phone: string;
}

/** 3e — OTP Verification (ACC-004). */
export function OtpVerifyForm({ phone }: OtpVerifyFormProps) {
  const router = useRouter();
  const errorId = useId();
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [verifying, setVerifying] = useSubmitting();
  const complete = code.length === OTP_LENGTH;

  function handleCodeChange(next: string) {
    setCode(next);
    setInvalid(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete || verifying) return;

    setVerifying(true);
    try {
      const { hasProfile } = await verifyOtp({ phone, code });
      router.push(hasProfile ? ROUTES.dashboard : ROUTES.profileSetup);
    } catch {
      setInvalid(true);
      setVerifying(false);
    }
  }

  return (
    <AuthCardFormSection variant="single" onSubmit={handleSubmit}>
      <BackLink
        href={withPhone(ROUTES.signInPhone, phone)}
        label={common.backLabel}
      />

      <AuthHeading
        variant="step"
        title={copy.title}
        subtitle={copy.subtitle(formatPhoneInput(phone))}
      />

      <OtpInput
        value={code}
        onChange={handleCodeChange}
        length={OTP_LENGTH}
        getDigitLabel={copy.digitLabel}
        invalid={invalid}
        describedBy={invalid ? errorId : undefined}
        disabled={verifying}
        autoFocus
      />

      {invalid && (
        <ErrorMessage id={errorId} variant="field" iconTone="neutral">
          {copy.incorrectCodeError}
        </ErrorMessage>
      )}

      <ResendCountdown
        prompt={copy.resendPrompt}
        countdownLabel={copy.resendCountdown}
        actionLabel={copy.resendAction}
        cooldownSeconds={OTP_RESEND_COOLDOWN_SECONDS}
        onResend={() => sendOtp({ phone })}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        disabled={!complete || verifying}
      >
        {copy.submitLabel}
      </Button>
    </AuthCardFormSection>
  );
}
