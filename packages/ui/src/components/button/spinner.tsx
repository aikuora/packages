import type { ReactElement } from "react";

const SPINNER_CLASSES = "ak:size-(--ui-space-4) ak:animate-spin ak:motion-reduce:animate-none";

/** The mark a loading button shows in place of its icon; the button's own state announces it. */
export function Spinner(): ReactElement {
  return (
    <svg className={SPINNER_CLASSES} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="28 10"
      />
    </svg>
  );
}
