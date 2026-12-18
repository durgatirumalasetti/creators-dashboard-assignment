import Image from "next/image";
import {
  LightningIcon,
  PaperPlaneTiltIcon,
  SparkleIcon,
} from "@/components/icons";
import { SAMPLE_SITE } from "@/content/website";
import { ICON_SIZE } from "@/constants/ui";
import { cx } from "@/lib/cx";
import type { WebsiteTheme } from "@/types/website";
import { PostsFeed } from "./PostsFeed";
import { ProfileColumn } from "./ProfileColumn";
import { SideColumn } from "./SideColumn";
import styles from "./CreatorSite.module.css";

const { nav, footer } = SAMPLE_SITE;

const ACCENT_CLASS = {
  purple: styles.accentPurple,
  charcoal: styles.accentCharcoal,
  orange: styles.accentOrange,
  red: styles.accentRed,
} as const;

const FONT_CLASS = {
  geist: styles.fontGeist,
  figtree: styles.fontFigtree,
  dmSans: styles.fontDmSans,
  urbanist: styles.fontUrbanist,
} as const;

interface CreatorSiteProps {
  theme: WebsiteTheme;
}

/**
 * "1a — Creator Website Home (Desktop)" — the sample creator site, authored at
 * 1440px and zoomed down inside the browser preview. Purely visual: it is inert.
 */
export function CreatorSite({ theme }: CreatorSiteProps) {
  return (
    <div
      className={cx(
        styles.site,
        ACCENT_CLASS[theme.accent],
        FONT_CLASS[theme.font],
      )}
      inert
    >
      <header className={styles.header}>
        <nav className={styles.nav}>
          <span className={cx(styles.navLink, styles.navActive)}>
            {nav.home}
          </span>
          <span className={styles.navLink}>{nav.exclusive}</span>
        </nav>
        <div className={styles.headerActions}>
          <span className={styles.logIn}>{nav.logIn}</span>
          <span className={styles.join}>{nav.join}</span>
          <span className={styles.share} aria-label={nav.share}>
            <PaperPlaneTiltIcon />
          </span>
        </div>
      </header>

      <main className={styles.main}>
        <ProfileColumn />
        <PostsFeed />
        <SideColumn />
      </main>

      <div className={styles.stickyBadgeTrack}>
        <span className={styles.stickyBadge}>
          <SparkleIcon />
          {SAMPLE_SITE.stickyBadge}
        </span>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerRow}>
          <span className={styles.poweredBy}>
            <LightningIcon />
            {footer.poweredBy}
          </span>
          <span className={styles.footerEnd}>
            <span className={styles.socials}>
              {footer.socials.map((social) => (
                <Image
                  key={social.id}
                  src={social.icon}
                  alt={social.label}
                  width={ICON_SIZE.md}
                  height={ICON_SIZE.md}
                  className={styles.social}
                />
              ))}
            </span>
            <span className={styles.subscribers}>{footer.subscribers}</span>
          </span>
        </div>
        <hr className={styles.footerDivider} />
        <div className={styles.footerRow}>
          <span className={styles.copyright}>{footer.copyright}</span>
          <span className={styles.footerCta}>{footer.cta}</span>
        </div>
      </footer>
    </div>
  );
}
