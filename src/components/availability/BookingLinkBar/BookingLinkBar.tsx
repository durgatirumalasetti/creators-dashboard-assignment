"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRightIcon, GlobeIcon } from "@/components/icons";
import { ROUTES, withUsername } from "@/constants/routes";
import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import styles from "./BookingLinkBar.module.css";

const copy = AVAILABILITY_CONTENT.bookingLink;
const COPIED_RESET_MS = 2000;

interface BookingLinkBarProps {
  username: string;
}

/** Floating booking link — copy the public link or open the creator's page. */
export function BookingLinkBar({ username }: BookingLinkBarProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copy.url(username));
      setCopied(true);
    } catch {
      /* Clipboard blocked (e.g. insecure context) — the link stays visible to copy by hand. */
    }
  }

  return (
    <aside className={styles.bar} aria-label={copy.label}>
      <GlobeIcon className={styles.globe} aria-hidden="true" />
      <span className={styles.text}>
        <span className={styles.label}>{copy.label}</span>
        <span className={styles.url}>{copy.display(username)}</span>
      </span>
      <button
        type="button"
        className={styles.copy}
        onClick={handleCopy}
        aria-live="polite"
      >
        {copied ? copy.copiedLabel : copy.copyLabel}
      </button>
      <Link
        href={withUsername(ROUTES.creatorWebsite, username)}
        className={styles.open}
      >
        <ArrowUpRightIcon className={styles.openIcon} aria-hidden="true" />
        {copy.openLabel}
      </Link>
    </aside>
  );
}
