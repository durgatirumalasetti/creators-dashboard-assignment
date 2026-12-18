import { cx } from "@/lib/cx";
import styles from "./InitialsAvatar.module.css";

interface InitialsAvatarProps {
  initials: string;
  className?: string;
}

/** Avatars / Initial Name — 32px dark circle with Manrope initials. */
export function InitialsAvatar({ initials, className }: InitialsAvatarProps) {
  return (
    <span className={cx(styles.avatar, className)} aria-hidden="true">
      {initials}
    </span>
  );
}
