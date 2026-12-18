import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { BookingsHero } from "@/components/bookings/BookingsHero/BookingsHero";
import { CallsDashboard } from "@/components/bookings/CallsDashboard/CallsDashboard";
import { GetStartedCard } from "@/components/bookings/GetStartedCard/GetStartedCard";
import {
  DEMO_CALL_REQUESTS,
  DEMO_CALL_STATS,
  DEMO_CALLS_NOW,
  DEMO_UPCOMING_CALLS,
} from "@/constants/bookings";
import { BOOKINGS_CONTENT } from "@/content/dashboard";
import { nowMoment, parseClock, timeZoneShortName } from "@/lib/calls";
import { requireDashboardAccount } from "@/server/account";
import { getAvailability, hasSavedAvailability } from "@/server/availability";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: BOOKINGS_CONTENT.metaTitle,
};

/** C0 — first-time intro (Hero + Get started). */
function BookingsIntro() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{BOOKINGS_CONTENT.title}</h1>
        <p className={styles.subtitle}>{BOOKINGS_CONTENT.subtitle}</p>
      </header>
      <BookingsHero />
      <GetStartedCard />
    </div>
  );
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Intro until availability is saved, then the calls dashboard (C48/C50). Reads the store per request.
 * `?at=16:02` previews the demo day at another time (13:45 → C1 landing, 15:52 → C48 join window open, 16:02 → C50 call live).
 */
async function BookingsContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await connection();
  const { at } = await searchParams;
  const base = DEMO_CALLS_NOW ?? nowMoment();
  const previewMinutes = parseClock(typeof at === "string" ? at : undefined);
  const now =
    previewMinutes === null
      ? base
      : { date: base.date, minutes: previewMinutes };
  const { username } = await requireDashboardAccount();
  if (!(await hasSavedAvailability(username))) return <BookingsIntro />;
  const { timezone } = await getAvailability(username);
  return (
    <CallsDashboard
      now={now}
      zone={timeZoneShortName(timezone)}
      stats={DEMO_CALL_STATS}
      initialRequests={DEMO_CALL_REQUESTS}
      initialUpcoming={DEMO_UPCOMING_CALLS}
    />
  );
}

export default function BookingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense>
      <BookingsContent searchParams={searchParams} />
    </Suspense>
  );
}
