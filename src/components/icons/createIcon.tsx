import type { SVGProps } from "react";

const PHOSPHOR_VIEWBOX = "0 0 256 256";

/** Builds a Phosphor-style (256 viewBox) icon whose colour follows `currentColor`. */
export function createIcon(path: string, displayName: string) {
  function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={PHOSPHOR_VIEWBOX}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <path d={path} />
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}
