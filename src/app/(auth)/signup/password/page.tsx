import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { CreatePasswordForm } from "@/components/auth/CreatePasswordForm/CreatePasswordForm";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { getEmailParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.newAccount.metaTitle,
};

async function CreatePasswordStep({
  searchParams,
}: Pick<PageProps<"/signup/password">, "searchParams">) {
  const email = getEmailParam(await searchParams);
  if (!email) redirect(ROUTES.signIn);

  return (
    <AuthCard>
      <CreatePasswordForm email={email} />
    </AuthCard>
  );
}

export default function SignUpPasswordPage({ searchParams }: PageProps<"/signup/password">) {
  return (
    <AuthScreen overlay="frosted">
      <Suspense>
        <CreatePasswordStep searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}
