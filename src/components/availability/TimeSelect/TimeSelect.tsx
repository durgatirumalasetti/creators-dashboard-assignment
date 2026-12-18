"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CaretDownIcon, CheckIcon } from "@/components/icons";
import { cx } from "@/lib/cx";
import styles from "./TimeSelect.module.css";

export interface TimeOption {
  value: number;
  label: string;
  disabled?: boolean;
  /** Shows the "In use" tag (disabled because it is already in the day's hours). */
  inUse?: boolean;
}

interface TimeSelectProps {
  label: string;
  value: number;
  options: TimeOption[];
  onChange: (value: number) => void;
  inUseLabel: string;
  footnote: string;
  /** Open with focus on mount — the start picker when "+" is pressed. */
  autoOpen?: boolean;
}

const ROWS_ABOVE_SELECTED = 2;

/** Time picker: trigger button + listbox ("Time list" in Figma). */
export function TimeSelect({
  label,
  value,
  options,
  onChange,
  inUseLabel,
  footnote,
  autoOpen = false,
}: TimeSelectProps) {
  const [open, setOpen] = useState(autoOpen);
  const [active, setActive] = useState(value);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const optionId = (time: number) => `${listId}-${time}`;
  const selected = options.find((option) => option.value === value);

  // Opening: focus the list and show the chosen time as the 3rd row, as in Figma
  // (6:00 PM · 6:30 PM · 7:00 PM ✓ · …), so the time just before it stays visible.
  useEffect(() => {
    const list = listRef.current;
    if (!open || !list) return;
    list.focus();
    const option = document.getElementById(optionId(active));
    if (option) {
      const rowStep =
        option.offsetHeight + parseFloat(getComputedStyle(list).rowGap || "0");
      const offset =
        option.getBoundingClientRect().top - list.getBoundingClientRect().top;
      list.scrollTop += offset - ROWS_ABOVE_SELECTED * rowStep;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when it opens
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handlePointer(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointer);
    return () => document.removeEventListener("pointerdown", handlePointer);
  }, [open]);

  function openList() {
    setActive(value);
    setOpen(true);
  }

  function close(refocus: boolean) {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }

  function choose(option: TimeOption) {
    if (option.disabled) return;
    onChange(option.value);
    close(true);
  }

  function moveActive(
    step: 1 | -1,
    from = options.findIndex((option) => option.value === active),
  ) {
    for (let i = from + step; i >= 0 && i < options.length; i += step) {
      if (!options[i].disabled) {
        setActive(options[i].value);
        document
          .getElementById(optionId(options[i].value))
          ?.scrollIntoView({ block: "nearest" });
        return;
      }
    }
  }

  function handleListKey(event: KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActive(-1);
        break;
      case "Home":
        event.preventDefault();
        moveActive(1, -1);
        break;
      case "End":
        event.preventDefault();
        moveActive(-1, options.length);
        break;
      case "Enter":
      case " ": {
        event.preventDefault();
        const option = options.find((item) => item.value === active);
        if (option) choose(option);
        break;
      }
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        close(true);
        break;
      case "Tab":
        close(false);
        break;
    }
  }

  function handleTriggerKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openList();
    }
  }

  return (
    <span ref={wrapRef} className={styles.wrap}>
      <button
        ref={triggerRef}
        type="button"
        className={cx(styles.trigger, open && styles.triggerOpen)}
        aria-label={`${label}: ${selected?.label ?? ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={handleTriggerKey}
      >
        {selected?.label}
        <CaretDownIcon className={styles.caret} aria-hidden="true" />
      </button>

      {open && (
        <div className={styles.popover}>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={label}
            aria-activedescendant={optionId(active)}
            tabIndex={-1}
            className={styles.list}
            onKeyDown={handleListKey}
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  id={optionId(option.value)}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  className={cx(
                    styles.option,
                    isSelected && styles.selected,
                    option.value === active && styles.active,
                    option.disabled && styles.disabled,
                  )}
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => choose(option)}
                  onPointerEnter={() =>
                    !option.disabled && setActive(option.value)
                  }
                >
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.inUse && (
                    <span className={styles.inUse}>{inUseLabel}</span>
                  )}
                  {isSelected && (
                    <CheckIcon className={styles.check} aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>
          <p className={styles.footnote}>{footnote}</p>
        </div>
      )}
    </span>
  );
}
