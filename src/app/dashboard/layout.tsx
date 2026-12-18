import { Suspense } from "react";
import { CallReminder } from "@/components/bookings/CallReminder/CallReminder";
import { Sidebar } from "@/components/dashboard/Sidebar/Sidebar";
import { cx } from "@/lib/cx";
import { requireDashboardAccount } from "@/server/account";
import { dashboardFontVariables } from "@/styles/dashboard-fonts";
import styles from "./layout.module.css";

/** Reads the session cookie, so it streams in under Suspense. */
async function SignedInSidebar() {
  const account = await requireDashboardAccount();
  return <Sidebar account={account} />;
}

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className={cx(styles.shell, dashboardFontVariables)}>
      <Suspense fallback={<Sidebar account={null} />}>
        <SignedInSidebar />
      </Suspense>
      <main className={styles.main}>{children}</main>
      {/* C51 — call reminder on every dashboard page; reads ?at= for the demo preview. */}
      <Suspense>
        <CallReminder />
      </Suspense>
    </div>
  );
}
