import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard, AuthCardSection } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { EmailSignInForm } from "@/components/auth/EmailSignInForm/EmailSignInForm";
import { SocialAuthButtons } from "@/components/auth/SocialAuthButtons/SocialAuthButtons";
import { Divider } from "@/components/ui/Divider/Divider";
import { AUTH_CONTENT } from "@/content/auth";
import { getEmailParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.heading.title,
};

/** Pre-fills the email when returning via "Edit" / back from a later step. */
async function PrefilledEmailForm({ searchParams }: Pick<PageProps<"/signin">, "searchParams">) {
  const email = getEmailParam(await searchParams);
  return <EmailSignInForm initialEmail={email} />;
}

export default function SignInPage({ searchParams }: PageProps<"/signin">) {
  return (
    <AuthScreen overlay="light">
      <AuthCard>
        <Suspense fallback={<EmailSignInForm />}>
          <PrefilledEmailForm searchParams={searchParams} />
        </Suspense>
        <Divider />
        <AuthCardSection variant="secondary">
          <SocialAuthButtons />
        </AuthCardSection>
      </AuthCard>
    </AuthScreen>
  );
}
