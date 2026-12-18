"use client";

import { useRouter } from "next/navigation";
import { PasswordStepForm } from "@/components/auth/PasswordStepForm/PasswordStepForm";
import { ErrorMessage } from "@/components/ui/ErrorMessage/ErrorMessage";
import { TextLink } from "@/components/ui/TextLink/TextLink";
import { ROUTES, withEmail } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { AuthApiError, login } from "@/lib/api/auth";
import styles from "./PasswordSignInForm.module.css";

const { existingAccount: copy } = AUTH_CONTENT;

interface PasswordSignInFormProps {
  email: string;
}

/** "3b — Continue with Email (Existing Account)". */
export function PasswordSignInForm({ email }: PasswordSignInFormProps) {
  const router = useRouter();

  async function handleSubmit(password: string) {
    try {
      const { hasProfile } = await login({ email, password });
      router.push(hasProfile ? ROUTES.dashboard : ROUTES.profileSetup);
    } catch (error) {
      return {
        invalid:
          error instanceof AuthApiError && error.code === "INVALID_CREDENTIALS",
      };
    }
  }

  return (
    <PasswordStepForm
      email={email}
      title={copy.title}
      subtitle={copy.subtitle}
      placeholder={copy.passwordPlaceholder}
      submitLabel={copy.submitLabel}
      autoComplete="current-password"
      belowFieldGap="sm"
      invalidEmphasis="strong"
      describesField
      belowField={(describedById, invalid) => (
        <>
          {invalid && (
            <ErrorMessage id={describedById} variant="field" iconTone="neutral">
              {copy.incorrectPasswordError}
            </ErrorMessage>
          )}
          <div className={styles.forgotRow}>
            <TextLink href={withEmail(ROUTES.forgotPassword, email)}>
              {copy.forgotPassword}
            </TextLink>
          </div>
        </>
      )}
      onSubmit={handleSubmit}
    />
  );
}
