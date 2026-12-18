import type { SVGProps } from "react";

/**
 * Avatar "user-01" — outline person (head + shoulders), 24 viewBox, 2px stroke.
 * At 45px the stroke renders 3.75px and the glyph 26.25×33.75, as in Figma.
 */
export function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1Z" />
    </svg>
  );
}
