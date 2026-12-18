import { Panel } from "@/components/availability/Panel/Panel";
import { SelectChip } from "@/components/availability/SelectChip/SelectChip";
import { RECOMMENDED_RULES, RULE_OPTIONS } from "@/constants/availability";
import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import type { BookingRules } from "@/types/availability";
import styles from "./BookingRulesCard.module.css";

const copy = AVAILABILITY_CONTENT.rules;
const RULE_KEYS = Object.keys(RULE_OPTIONS) as Array<keyof BookingRules>;

interface BookingRulesCardProps {
  rules: BookingRules;
  onChange: (rules: BookingRules) => void;
}

/** Card / Booking rules — break, notice and how far ahead people can book. */
export function BookingRulesCard({ rules, onChange }: BookingRulesCardProps) {
  const isRecommended = RULE_KEYS.every(
    (key) => rules[key] === RECOMMENDED_RULES[key],
  );

  return (
    <Panel title={copy.title} description={copy.body} className={styles.card}>
      {RULE_KEYS.map((key) => {
        const id = `rule-${key}`;
        return (
          <div key={key} className={styles.rule}>
            <label htmlFor={id} className={styles.label}>
              {copy[key].label}
            </label>
            <SelectChip
              id={id}
              value={rules[key]}
              onChange={(event) =>
                onChange({ ...rules, [key]: Number(event.target.value) })
              }
            >
              {RULE_OPTIONS[key].map((option) => (
                <option key={option} value={option}>
                  {copy[key].format(option)}
                </option>
              ))}
            </SelectChip>
          </div>
        );
      })}
      <button
        type="button"
        className={styles.reset}
        onClick={() => onChange(RECOMMENDED_RULES)}
        disabled={isRecommended}
      >
        {copy.resetLabel}
      </button>
    </Panel>
  );
}
