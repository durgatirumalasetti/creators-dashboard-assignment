import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import styles from "./BackLink.module.css";

interface BackLinkProps {
  href: string;
  label: string;
}

/** Back Row — 16px ArrowLeft returning to the previous auth step. */
export function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link href={href} className={styles.back} aria-label={label}>
      <ArrowLeftIcon />
    </Link>
  );
}
