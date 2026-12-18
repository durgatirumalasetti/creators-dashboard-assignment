import { TextLink } from "@/components/ui/TextLink/TextLink";
import styles from "./EmailChip.module.css";

interface EmailChipProps {
  email: string;
  editLabel: string;
  editHref: string;
}

/** Email Chip — read-only email of the account being used, with an "Edit" action. */
export function EmailChip({ email, editLabel, editHref }: EmailChipProps) {
  return (
    <div className={styles.chip}>
      <span className={styles.email}>{email}</span>
      <TextLink href={editHref}>{editLabel}</TextLink>
    </div>
  );
}
