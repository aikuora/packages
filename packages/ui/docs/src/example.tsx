import { Theme } from "@aikuora/ui";
import type { TokenOverrides } from "@aikuora/ui";
import { useEffect, useId, useState } from "react";
import type { ReactElement } from "react";

import { ACCENTS } from "./accents.ts";

/** An example: a component of the examples module, which the build gave its `source`. */
export type ExampleOf = (() => ReactElement) & { source: string };

export interface ExampleProps {
  of: ExampleOf;
  /** What the example shows, above it. */
  title?: string;
}

const THEMES = [
  { name: "neutral", label: "Neutral" },
  { name: "aikuora", label: "Aikuora" },
];
const DEFAULT_ACCENT = "";

function accentTokens(id: string): TokenOverrides {
  const accent = ACCENTS.find((candidate) => candidate.id === id);
  if (accent === undefined) {
    return {};
  }
  const ink = accent.ink === "white" ? "oklch(1 0 0)" : "var(--ui-near-black)";
  return { "--ui-accent": accent.value, "--ui-on-accent": ink };
}

/** A list as System v2 draws a field: a sunk fill with a low edge, and its own chevron. */
const SELECT =
  "h-8 w-full min-w-0 cursor-pointer appearance-none rounded-ui-sm border-0 bg-field-bg py-0 pr-8 pl-ui-3 font-ui text-nav text-ink shadow-[inset_0_0_0_1px_var(--ui-field-edge)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ui-field-edge-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

interface ChoiceProps {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChoose: (value: string) => void;
}

/** One of an example's controls: a labelled list of what can be chosen. */
function Choice({ label, value, options, onChoose }: ChoiceProps): ReactElement {
  const id = useId();
  return (
    <label
      className="flex min-w-0 flex-col gap-ui-1 text-meta text-muted sm:flex-row sm:items-center sm:gap-ui-2"
      htmlFor={id}
    >
      {label}
      <span className="relative flex items-center">
        <select
          id={id}
          className={SELECT}
          value={value}
          onChange={(event) => onChoose(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="pointer-events-none absolute right-2.5 size-3.5 fill-none stroke-current stroke-[1.5] text-muted"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}

const THEME_OPTIONS = THEMES.map(({ name, label }) => ({ value: name, label }));
const ACCENT_OPTIONS = [
  { value: DEFAULT_ACCENT, label: "Theme's own" },
  ...ACCENTS.map(({ id, name }) => ({ value: id, label: name })),
];

/** The stage an example draws on: its theme's own ground, a step below the frame around it. */
const PREVIEW =
  "flex min-h-36 flex-wrap items-center justify-center rounded-ui-md p-ui-6 shadow-ui-well sm:p-ui-7";

/**
 * A live example with its source. Its own controls choose the theme it draws in, neutral or
 * Aikuora's, and the accent, among the prototype's sixteen; the site's mode, set in the header,
 * reaches it through the theme around the page.
 */
export function Example({ of: Live, title }: ExampleProps): ReactElement {
  const [theme, setTheme] = useState("aikuora");
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [still, setStill] = useState(false);
  const titleId = useId();
  // A choice redraws the example in the theme or accent chosen, so nothing in it eases there from
  // the one it had; the next frame gives the easing back.
  useEffect(() => {
    if (still) {
      const frame = requestAnimationFrame(() => setStill(false));
      return () => cancelAnimationFrame(frame);
    }
  }, [still]);
  const choose = (set: (value: string) => void) => (value: string) => {
    setStill(true);
    set(value);
  };
  return (
    <figure
      aria-labelledby={title === undefined ? undefined : titleId}
      className="mx-0 my-ui-6 rounded-ui-lg bg-surface-1 p-1.5 shadow-ui-1"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-ui-5 gap-y-ui-2 px-ui-3 pt-ui-1 pb-ui-2">
        {title === undefined ? null : (
          <p id={titleId} className="m-0 text-nav font-medium text-ink">
            {title}
          </p>
        )}
        <div className="grid w-full grid-cols-2 gap-ui-3 sm:flex sm:w-auto sm:items-center sm:gap-ui-4">
          <Choice label="Theme" value={theme} options={THEME_OPTIONS} onChoose={choose(setTheme)} />
          <Choice
            label="Accent"
            value={accent}
            options={ACCENT_OPTIONS}
            onChoose={choose(setAccent)}
          />
        </div>
      </div>
      <Theme
        name={theme}
        tokens={accentTokens(accent)}
        className={`${PREVIEW} ${still ? "[&_*]:transition-none" : ""}`}
      >
        <Live />
      </Theme>
      <div className="mt-1.5 min-w-0" dangerouslySetInnerHTML={{ __html: Live.source }} />
    </figure>
  );
}
