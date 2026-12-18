"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";
import { BrowserFrame } from "@/components/website/BrowserFrame/BrowserFrame";
import { CustomizePanel } from "@/components/website/CustomizePanel/CustomizePanel";
import { FeatureList } from "@/components/website/FeatureList/FeatureList";
import { CreatorSite } from "@/components/website/site/CreatorSite";
import { ROUTES } from "@/constants/routes";
import { DEFAULT_WEBSITE_THEME } from "@/constants/website";
import { WEBSITE_CONTENT } from "@/content/website";
import { saveWebsite } from "@/lib/api/website";
import { cx } from "@/lib/cx";
import { siteFontVariables } from "@/styles/site-fonts";
import type { WebsiteTheme } from "@/types/website";
import styles from "./WebsiteSetup.module.css";

const copy = WEBSITE_CONTENT;

interface WebsiteSetupProps {
  username: string;
}

/** 3g — Your Website (Preview + Customize). */
export function WebsiteSetup({ username }: WebsiteSetupProps) {
  const router = useRouter();
  const [theme, setTheme] = useState<WebsiteTheme>(DEFAULT_WEBSITE_THEME);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleComplete() {
    setSaving(true);
    setFailed(false);
    try {
      await saveWebsite({ username, ...theme });
      router.push(ROUTES.dashboard);
    } catch {
      setFailed(true);
      setSaving(false);
    }
  }

  return (
    <main className={cx(styles.page, siteFontVariables)}>
      <header className={styles.header}>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.subtitle}>{copy.subtitle}</p>
      </header>

      <div className={styles.layout}>
        <BrowserFrame url={copy.siteUrl(username)} label={copy.previewLabel}>
          <CreatorSite theme={theme} />
        </BrowserFrame>

        <div className={styles.side}>
          <CustomizePanel
            theme={theme}
            onChange={setTheme}
            className={styles.panel}
          />
          <FeatureList />
        </div>

        <div className={styles.actions}>
          <Button
            variant="accent"
            size="xl"
            typeface="base"
            className={styles.complete}
            onClick={handleComplete}
            disabled={saving}
          >
            {saving ? copy.savingLabel : copy.completeLabel}
          </Button>
          <Button
            variant="outline"
            size="xl"
            className={styles.skip}
            onClick={() => router.push(ROUTES.dashboard)}
          >
            {copy.skipLabel}
          </Button>
        </div>
        {failed && (
          <p className={styles.error} role="alert">
            {copy.saveError}
          </p>
        )}
      </div>
    </main>
  );
}
