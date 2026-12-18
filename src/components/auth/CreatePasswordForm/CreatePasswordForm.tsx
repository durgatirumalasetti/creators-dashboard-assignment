"use client";

import { useRouter } from "next/navigation";
import { PasswordStepForm } from "@/components/auth/PasswordStepForm/PasswordStepForm";
import { ErrorMessage } from "@/components/ui/ErrorMessage/ErrorMessage";
import { HelperText } from "@/components/ui/HelperText/HelperText";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { AuthApiError, signup } from "@/lib/api/auth";
import { isStrongPassword } from "@/lib/validation";

const { newAccount: copy } = AUTH_CONTENT;

interface CreatePasswordFormProps {
  email: string;
}

/** "3c — Continue with Email (New Account)". */
export function CreatePasswordForm({ email }: CreatePasswordFormProps) {
  const router = useRouter();

  async function handleSubmit(password: string) {
    if (!isStrongPassword(password)) {
      return { invalid: true };
    }
    try {
      await signup({ email, password });
      router.push(ROUTES.profileSetup);
    } catch (error) {
      return {
        invalid:
          error instanceof AuthApiError && error.code === "WEAK_PASSWORD",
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
      autoComplete="new-password"
      belowFieldGap="md"
      lockSubmitWhileInvalid
      describesField
      belowField={(describedById, invalid) =>
        // Fallback state: the requirements hint turns into the error message.
        invalid ? (
          <ErrorMessage id={describedById} variant="field" iconTone="neutral">
            {copy.weakPasswordError}
          </ErrorMessage>
        ) : (
          <HelperText id={describedById}>{copy.requirements}</HelperText>
        )
      }
      onSubmit={handleSubmit}
    />
  );
}
