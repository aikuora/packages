import { Theme } from "@aikuora/ui";
import type { TokenOverrides } from "@aikuora/ui";
import { useEffect, useId, useState } from "react";
import type { ReactElement } from "react";

import { ACCENTS } from "./accents.ts";

/** An example: a component of the examples module, which the build gave its `source`. */
export type ExampleOf = (() => ReactElement) & { source?: string };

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

const SELECT =
  "rounded-ui-sm border border-line bg-field-bg px-ui-2 py-ui-1 font-ui text-nav text-ink";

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
    <label className="flex items-center gap-ui-2" htmlFor={id}>
      {label}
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
    </label>
  );
}

const THEME_OPTIONS = THEMES.map(({ name, label }) => ({ value: name, label }));
const ACCENT_OPTIONS = [
  { value: DEFAULT_ACCENT, label: "Theme's own" },
  ...ACCENTS.map(({ id, name }) => ({ value: id, label: name })),
];

/**
 * A live example with its source. Its own controls choose the theme it draws in, neutral or
 * Aikuora's, and the accent, among the prototype's sixteen; the site's mode, set in the header,
 * reaches it through the theme around the page.
 */
export function Example({ of: Live, title }: ExampleProps): ReactElement {
  const [theme, setTheme] = useState("aikuora");
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [still, setStill] = useState(false);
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
    <figure className="my-ui-6 mx-0 rounded-ui-md border border-line">
      {title === undefined ? null : (
        <figcaption className="px-ui-4 pt-ui-3 text-nav text-muted">{title}</figcaption>
      )}
      <div className="flex flex-wrap items-center gap-ui-4 px-ui-4 py-ui-3 text-nav text-ink">
        <Choice label="Theme" value={theme} options={THEME_OPTIONS} onChoose={choose(setTheme)} />
        <Choice
          label="Accent"
          value={accent}
          options={ACCENT_OPTIONS}
          onChoose={choose(setAccent)}
        />
      </div>
      <Theme
        name={theme}
        tokens={accentTokens(accent)}
        className={still ? "p-ui-5 [&_*]:transition-none" : "p-ui-5"}
      >
        <Live />
      </Theme>
      {Live.source === undefined ? null : (
        <div className="min-w-0" dangerouslySetInnerHTML={{ __html: Live.source }} />
      )}
    </figure>
  );
}
