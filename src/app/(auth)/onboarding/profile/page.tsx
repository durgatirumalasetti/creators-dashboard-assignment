import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthScreen } from "@/components/auth/AuthScreen/AuthScreen";
import { ProfileForm } from "@/components/onboarding/ProfileForm/ProfileForm";
import { ONBOARDING_CONTENT } from "@/content/onboarding";

export const metadata: Metadata = {
  title: ONBOARDING_CONTENT.profile.metaTitle,
};

export default function ProfileSetupPage() {
  return (
    <AuthScreen overlay="frosted">
      <AuthCard size="compact">
        <ProfileForm />
      </AuthCard>
    </AuthScreen>
  );
}
