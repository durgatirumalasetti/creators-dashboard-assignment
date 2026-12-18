import { CreditCardIcon, ImageIcon, LinkSimpleIcon } from "@/components/icons";
import { WEBSITE_CONTENT } from "@/content/website";
import styles from "./FeatureList.module.css";

const FEATURE_ICON = {
  image: ImageIcon,
  card: CreditCardIcon,
  link: LinkSimpleIcon,
} as const;

/** "What your website can do" checklist under the customise panel. */
export function FeatureList() {
  return (
    <ul className={styles.list}>
      {WEBSITE_CONTENT.features.map(({ icon, text }) => {
        const Icon = FEATURE_ICON[icon];
        return (
          <li key={text} className={styles.item}>
            <Icon className={styles.icon} aria-hidden="true" />
            {text}
          </li>
        );
      })}
    </ul>
  );
}
