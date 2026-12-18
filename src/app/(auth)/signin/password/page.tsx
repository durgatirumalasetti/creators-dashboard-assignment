import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { PasswordSignInForm } from "@/components/auth/PasswordSignInForm/PasswordSignInForm";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { getEmailParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.existingAccount.metaTitle,
};

async function PasswordStep({ searchParams }: Pick<PageProps<"/signin/password">, "searchParams">) {
  const email = getEmailParam(await searchParams);
  if (!email) redirect(ROUTES.signIn);

  return (
    <AuthCard>
      <PasswordSignInForm email={email} />
    </AuthCard>
  );
}

export default function SignInPasswordPage({ searchParams }: PageProps<"/signin/password">) {
  return (
    <AuthScreen overlay="frosted">
      <Suspense>
        <PasswordStep searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}
