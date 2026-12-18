import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { ResetPasswordRequestForm } from "@/components/auth/ResetPasswordRequestForm/ResetPasswordRequestForm";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { getEmailParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.resetPassword.metaTitle,
};

async function ResetPasswordStep({
  searchParams,
}: Pick<PageProps<"/forgot-password">, "searchParams">) {
  const email = getEmailParam(await searchParams);
  if (!email) redirect(ROUTES.signIn);

  return (
    <AuthCard>
      <ResetPasswordRequestForm email={email} />
    </AuthCard>
  );
}

export default function ForgotPasswordPage({ searchParams }: PageProps<"/forgot-password">) {
  return (
    <AuthScreen overlay="frosted">
      <Suspense>
        <ResetPasswordStep searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}
