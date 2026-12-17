import type { ThemeMode } from "@aikuora/ui";
import type { ReactElement } from "react";

export interface ModeControlProps {
  mode: ThemeMode;
  onModeChange: (mode: ThemeMode) => void;
}

const SWITCH =
  "sk:inline-flex sk:cursor-pointer sk:items-center sk:gap-ui-2 sk:rounded-ui-pill sk:border-0 sk:bg-transparent sk:p-ui-1 sk:font-ui sk:text-nav sk:text-ink sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus";
const TRACK =
  "sk:relative sk:inline-block sk:h-5 sk:w-9 sk:rounded-ui-pill sk:border sk:border-line";
const THUMB =
  "sk:absolute sk:top-0.5 sk:left-0.5 sk:size-3.5 sk:rounded-ui-pill sk:bg-ink sk:transition-transform sk:duration-150 sk:ease-ui";

/** The one control of the site's mode: on is dark, off is light. */
export function ModeControl({ mode, onModeChange }: ModeControlProps): ReactElement {
  const dark = mode === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      className={SWITCH}
      onClick={() => onModeChange(dark ? "light" : "dark")}
    >
      <span>Dark mode</span>
      <span aria-hidden="true" className={`${TRACK} ${dark ? "sk:bg-accent" : "sk:bg-surface-2"}`}>
        <span className={`${THUMB} ${dark ? "sk:translate-x-4" : ""}`} />
      </span>
    </button>
  );
}
