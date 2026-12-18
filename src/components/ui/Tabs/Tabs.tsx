"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Tabs.module.css";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  icon: ReactNode;
}

interface TabsProps<T extends string> {
  /** Prefix for element ids: tabs are `${idBase}-tab-${id}`, panels `${idBase}-panel-${id}`. */
  idBase: string;
  label: string;
  items: readonly TabItem<T>[];
  value: T;
  /** Asked to switch; the page may hold the switch back (e.g. unsaved changes). */
  onSelect: (id: T) => void;
}

export const tabId = (idBase: string, id: string) => `${idBase}-tab-${id}`;
export const panelId = (idBase: string, id: string) => `${idBase}-panel-${id}`;

/**
 * C41/C42 — segmented tabs. Arrow keys move focus; Enter/Space switches
 * (manual activation, so a switch that needs confirming isn't fired by browsing).
 */
export function Tabs<T extends string>({
  idBase,
  label,
  items,
  value,
  onSelect,
}: TabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className={styles.list}
    >
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={tabId(idBase, item.id)}
            aria-selected={selected}
            aria-controls={panelId(idBase, item.id)}
            tabIndex={selected ? 0 : -1}
            className={cx(styles.tab, selected && styles.selected)}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
            {/* data-label reserves the bold width, so tabs don’t shift when selected */}
            <span className={styles.label} data-label={item.label}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
