import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { PhoneSignInForm } from "@/components/auth/PhoneSignInForm/PhoneSignInForm";
import { Divider } from "@/components/ui/Divider/Divider";
import { QUERY_KEYS } from "@/constants/routes";
import { AUTH_CONTENT } from "@/content/auth";

export const metadata: Metadata = {
  title: AUTH_CONTENT.heading.title,
};

/** Pre-fills the number when returning from the OTP step ("Edit" / back). */
async function PrefilledPhoneForm({
  searchParams,
}: Pick<PageProps<"/signin/phone">, "searchParams">) {
  const value = (await searchParams)[QUERY_KEYS.phone];
  const phone = Array.isArray(value) ? value[0] : value;
  return <PhoneSignInForm initialPhone={phone} />;
}

export default function SignInPhonePage({ searchParams }: PageProps<"/signin/phone">) {
  return (
    <AuthScreen overlay="light">
      <AuthCard>
        <Suspense fallback={<PhoneSignInForm />}>
          <PrefilledPhoneForm searchParams={searchParams} />
        </Suspense>
        <Divider />
      </AuthCard>
    </AuthScreen>
  );
}
