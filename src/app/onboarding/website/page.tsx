import type { Metadata } from "next";
import { Suspense } from "react";
import { WebsiteSetup } from "@/components/website/WebsiteSetup/WebsiteSetup";
import { WEBSITE_CONTENT } from "@/content/website";
import { getUsernameParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: WEBSITE_CONTENT.metaTitle,
};

async function WebsiteStep({ searchParams }: Pick<PageProps<"/onboarding/website">, "searchParams">) {
  const username = getUsernameParam(await searchParams) ?? WEBSITE_CONTENT.fallbackUsername;
  return <WebsiteSetup username={username} />;
}

export default function WebsiteSetupPage({ searchParams }: PageProps<"/onboarding/website">) {
  return (
    <Suspense>
      <WebsiteStep searchParams={searchParams} />
    </Suspense>
  );
}
