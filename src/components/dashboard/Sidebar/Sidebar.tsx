"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import {
  CalendarIcon,
  CaretDownIcon,
  CaretRightIcon,
  CaretUpIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  HandshakeIcon,
  HouseIcon,
  BookOpenIcon,
  ImagesIcon,
  LightningIcon,
  ListIcon,
  SignOutIcon,
  WalletIcon,
  XIcon,
} from "@/components/icons";
import { InitialsAvatar } from "@/components/dashboard/InitialsAvatar/InitialsAvatar";
import { ROUTES, withUsername } from "@/constants/routes";
import { logout } from "@/lib/api/auth";
import {
  DASHBOARD_CONTENT,
  type DashboardNavIcon,
  type DashboardNavItem,
} from "@/content/dashboard";
import { cx } from "@/lib/cx";
import type { DashboardAccount } from "@/server/account";
import styles from "./Sidebar.module.css";

const copy = DASHBOARD_CONTENT;

const NAV_ICONS: Record<
  DashboardNavIcon,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  house: HouseIcon,
  calendar: CalendarIcon,
  chat: ChatCircleDotsIcon,
  chart: ChartBarIcon,
  handshake: HandshakeIcon,
  lightning: LightningIcon,
  images: ImagesIcon,
  wallet: WalletIcon,
  book: BookOpenIcon,
};

function NavItem({
  item,
  active,
  onNavigate,
}: {
  item: DashboardNavItem;
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = NAV_ICONS[item.icon];
  const content = (
    <>
      <span className={styles.itemLabel}>
        <Icon className={styles.itemIcon} />
        {item.label}
      </span>
      {item.badge !== undefined && (
        <span className={styles.badge} aria-label={copy.badgeLabel(item.badge)}>
          {item.badge}
        </span>
      )}
    </>
  );

  if (!item.href) {
    return (
      <span className={styles.item} aria-disabled="true">
        {content}
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      className={cx(styles.item, active && styles.itemActive)}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {content}
    </Link>
  );
}

/**
 * Account block at the bottom of the sidebar. Clicking it (the ⌃⌄ carets) opens
 * a small menu above it with "Log out". Esc, Tab or a click outside closes it.
 */
function AccountMenu({ account }: { account: DashboardAccount }) {
  const router = useRouter();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    itemRef.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  async function signOut() {
    setLeaving(true);
    try {
      await logout();
    } finally {
      // Even if the request failed, leave the dashboard; the server is the source of truth.
      router.replace(ROUTES.signIn);
      router.refresh();
    }
  }

  return (
    <div
      ref={wrapRef}
      className={styles.accountWrap}
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "Escape") {
          event.stopPropagation();
          setOpen(false);
          buttonRef.current?.focus();
        } else if (event.key === "Tab") {
          setOpen(false);
        }
      }}
    >
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={copy.accountMenuLabel}
          className={styles.accountMenu}
        >
          <button
            ref={itemRef}
            type="button"
            role="menuitem"
            className={styles.accountMenuItem}
            disabled={leaving}
            onClick={signOut}
          >
            <SignOutIcon className={styles.itemIcon} aria-hidden="true" />
            {leaving ? copy.loggingOutLabel : copy.logoutLabel}
          </button>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        className={cx(styles.account, styles.accountButton)}
        aria-label={`${copy.accountMenuLabel}: ${account.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <InitialsAvatar initials={account.initials} />
        <span className={styles.accountText}>
          <span className={styles.accountName}>{account.name}</span>
          <span className={styles.accountEmail}>{account.contact}</span>
        </span>
        <span className={styles.accountCarets} aria-hidden="true">
          <CaretUpIcon className={styles.caret} />
          <CaretDownIcon className={styles.caret} />
        </span>
      </button>
    </div>
  );
}

interface SidebarProps {
  /** The signed-in creator; null while it loads (placeholders are shown). */
  account: DashboardAccount | null;
}

/**
 * Dashboard sidebar — brand, website link, grouped navigation, account block.
 * Desktop: pinned column. ≤1024px: a top bar with a menu button that slides
 * the sidebar in as a drawer (Escape, the backdrop or a link closes it).
 */
export function Sidebar({ account }: SidebarProps) {
  const pathname = usePathname();
  const drawerId = useId();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const brand = (
    <div className={styles.brand}>
      <span className={styles.logo} aria-hidden="true" />
      <span className={styles.brandName}>{copy.brand}</span>
    </div>
  );

  return (
    <>
      <header className={styles.topbar}>
        {brand}
        <button
          type="button"
          className={styles.menuButton}
          aria-label={copy.openMenuLabel}
          aria-expanded={open}
          aria-controls={drawerId}
          onClick={() => setOpen(true)}
        >
          <ListIcon />
        </button>
      </header>

      <div
        className={cx(styles.backdrop, open && styles.backdropVisible)}
        aria-hidden="true"
        onClick={close}
      />

      <aside
        id={drawerId}
        className={cx(styles.sidebar, open && styles.sidebarOpen)}
      >
        <div className={styles.sidebarHead}>
          {brand}
          <button
            type="button"
            className={styles.closeButton}
            aria-label={copy.closeMenuLabel}
            onClick={close}
          >
            <XIcon />
          </button>
        </div>

        <div className={styles.website}>
          <span className={styles.websiteLabel}>{copy.websiteLabel}</span>
          {account ? (
            <Link
              href={withUsername(ROUTES.creatorWebsite, account.username)}
              className={styles.websitePill}
              aria-label={`${copy.openWebsiteLabel}: ${copy.siteUrl(account.username)}`}
              onClick={close}
            >
              <InitialsAvatar initials={account.initials} />
              <span className={styles.websiteUrl}>
                {copy.siteUrl(account.username)}
              </span>
              <CaretRightIcon className={styles.caret} />
            </Link>
          ) : (
            <span className={cx(styles.websitePill, styles.loading)} />
          )}
        </div>

        <nav className={styles.nav} aria-label={copy.navLabel}>
          {copy.sections.map((section) => (
            <div key={section.label} className={styles.section}>
              <span className={styles.sectionLabel}>{section.label}</span>
              {section.items.map((item: DashboardNavItem) => (
                <NavItem
                  key={item.label}
                  item={item}
                  active={
                    item.href !== undefined && pathname.startsWith(item.href)
                  }
                  onNavigate={close}
                />
              ))}
            </div>
          ))}
        </nav>

        {account ? (
          <AccountMenu account={account} />
        ) : (
          <div className={cx(styles.account, styles.loading)} />
        )}
      </aside>
    </>
  );
}
