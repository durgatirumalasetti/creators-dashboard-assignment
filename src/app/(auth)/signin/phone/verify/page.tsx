import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { OtpVerifyForm } from "@/components/auth/OtpVerifyForm/OtpVerifyForm";
import { ROUTES } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";
import { getPhoneParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: AUTH_CONTENT.verifyCode.metaTitle,
};

async function VerifyStep({ searchParams }: Pick<PageProps<"/signin/phone/verify">, "searchParams">) {
  const phone = getPhoneParam(await searchParams);
  if (!phone) redirect(ROUTES.signInPhone);

  return (
    <AuthCard>
      <OtpVerifyForm phone={phone} />
    </AuthCard>
  );
}

export default function VerifyPhonePage({ searchParams }: PageProps<"/signin/phone/verify">) {
  return (
    <AuthScreen overlay="frosted">
      <Suspense>
        <VerifyStep searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}
