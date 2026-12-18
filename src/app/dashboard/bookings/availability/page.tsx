import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { AvailabilityEditor } from "@/components/availability/AvailabilityEditor/AvailabilityEditor";
import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import { requireDashboardAccount } from "@/server/account";
import { getAvailability } from "@/server/availability";

export const metadata: Metadata = {
  title: AVAILABILITY_CONTENT.metaTitle,
};

/** Reads the signed-in creator's saved availability per request, so it can't be prerendered. */
async function SavedAvailability() {
  await connection();
  const { username } = await requireDashboardAccount();
  return (
    <AvailabilityEditor
      username={username}
      initial={await getAvailability(username)}
    />
  );
}

export default function AvailabilityPage() {
  return (
    <Suspense>
      <SavedAvailability />
    </Suspense>
  );
}
