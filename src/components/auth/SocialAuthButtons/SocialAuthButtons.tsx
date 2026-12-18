"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { AUTH_CONTENT } from "@/content/auth";
import { ICON_SIZE } from "@/constants/ui";
import styles from "./SocialAuthButtons.module.css";

const { social } = AUTH_CONTENT;
const PROVIDERS = [social.google, social.apple];

/**
 * Section B — "Sign in with Google" / "Sign in with Apple".
 * OAuth isn't configured yet (needs Google / Apple client credentials), so a
 * click explains that and points to email or mobile instead of doing nothing.
 */
export function SocialAuthButtons() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <>
      {PROVIDERS.map((provider) => (
        <Button
          key={provider.label}
          type="button"
          variant="social"
          size="lg"
          fullWidth
          onClick={() => setNotice(social.notConfigured(provider.name))}
          leadingIcon={
            <Image
              src={provider.icon}
              alt=""
              width={ICON_SIZE.md}
              height={ICON_SIZE.md}
            />
          }
        >
          {provider.label}
        </Button>
      ))}
      <p className={styles.notice} role="status">
        {notice}
      </p>
    </>
  );
}
