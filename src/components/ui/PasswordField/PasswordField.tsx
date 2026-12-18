"use client";

import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@/components/icons";
import {
  TextField,
  type TextFieldProps,
} from "@/components/ui/TextField/TextField";
import styles from "./PasswordField.module.css";

interface PasswordFieldProps extends Omit<TextFieldProps, "type"> {
  showLabel: string;
  hideLabel: string;
}

/** Textfield with the "Password Visibility Toggle" (Eye) as a trailing control. */
export function PasswordField({
  showLabel,
  hideLabel,
  ...inputProps
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.wrapper}>
      <TextField
        {...inputProps}
        type={visible ? "text" : "password"}
        className={styles.input}
      />
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
      >
        {visible ? <EyeSlashIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}
