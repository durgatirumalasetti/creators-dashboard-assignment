"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WelcomeForm } from "@/components/auth/WelcomeForm/WelcomeForm";
import { EnvelopeIcon } from "@/components/icons";
import { TextField } from "@/components/ui/TextField/TextField";
import { ROUTES, withPhone } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { useSubmitting } from "@/lib/useSubmitting";
import { sendOtp } from "@/lib/api/auth";
import { formatPhoneInput, toE164 } from "@/lib/phone";

const { phone: copy } = AUTH_CONTENT;

interface PhoneSignInFormProps {
  initialPhone?: string;
}

/** 3a — Sign In or Sign Up via Phone (ACC-001a). Sends an OTP, then verifies. */
export function PhoneSignInForm({ initialPhone = "" }: PhoneSignInFormProps) {
  const router = useRouter();
  const [phone, setPhone] = useState(formatPhoneInput(initialPhone));
  const [submitting, setSubmitting] = useSubmitting();
  const e164 = toE164(phone);

  async function handleSubmit() {
    if (!e164) return;
    setSubmitting(true);
    try {
      await sendOtp({ phone: e164 });
      router.push(withPhone(ROUTES.signInPhoneVerify, e164));
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <WelcomeForm
      fieldLabel={copy.label}
      switchAction={{
        label: copy.useEmailLabel,
        href: ROUTES.signIn,
        icon: <EnvelopeIcon />,
      }}
      renderField={(inputId) => (
        <TextField
          id={inputId}
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          placeholder={copy.placeholder}
          value={phone}
          onChange={(event) => setPhone(formatPhoneInput(event.target.value))}
        />
      )}
      submitLabel={copy.submitLabel}
      canSubmit={e164 !== null && !submitting}
      onSubmit={handleSubmit}
    />
  );
}
