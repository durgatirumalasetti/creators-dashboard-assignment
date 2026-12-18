import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { LANDING_CONTENT } from "@/content/landing";
import { ROUTES } from "@/constants/routes";
import styles from "./Navbar.module.css";

const { nav } = LANDING_CONTENT;

export function Navbar() {
  return (
    <header className={styles.nav}>
      <Link
        href={ROUTES.home}
        className={styles.logo}
        aria-label={nav.logoLabel}
      />

      <nav aria-label="Primary">
        <ul className={styles.links}>
          {nav.links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.auth}>
        <Link href={nav.signIn.href} className={styles.signIn}>
          {nav.signIn.label}
        </Link>
        <Button href={nav.cta.href} variant="lofiDark" size="sm">
          {nav.cta.label}
        </Button>
      </div>
    </header>
  );
}
