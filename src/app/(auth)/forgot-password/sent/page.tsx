import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { CheckInboxCard } from "@/components/auth/CheckInboxCard/CheckInboxCard";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { getEmailParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.checkInbox.metaTitle,
};

async function CheckInboxStep({
  searchParams,
}: Pick<PageProps<"/forgot-password/sent">, "searchParams">) {
  const email = getEmailParam(await searchParams);
  if (!email) redirect(ROUTES.signIn);

  return (
    <AuthCard>
      <CheckInboxCard email={email} />
    </AuthCard>
  );
}

export default function CheckInboxPage({ searchParams }: PageProps<"/forgot-password/sent">) {
  return (
    <AuthScreen overlay="frosted">
      <Suspense>
        <CheckInboxStep searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}
