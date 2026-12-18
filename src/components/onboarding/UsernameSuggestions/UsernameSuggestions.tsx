import styles from "./UsernameSuggestions.module.css";

interface UsernameSuggestionsProps {
  label: string;
  groupLabel: string;
  suggestions: string[];
  getChipLabel: (username: string) => string;
  onPick: (username: string) => void;
}

/** "Try: [aanya.kapoor] [aanya_k] [itsaanya]" — clicking a chip fills the username. */
export function UsernameSuggestions({
  label,
  groupLabel,
  suggestions,
  getChipLabel,
  onPick,
}: UsernameSuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className={styles.row} role="group" aria-label={groupLabel}>
      <span className={styles.label} aria-hidden="true">
        {label}
      </span>
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          className={styles.chip}
          aria-label={getChipLabel(suggestion)}
          onClick={() => onPick(suggestion)}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
