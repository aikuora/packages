import { Theme } from "@aikuora/ui";
import type { TokenOverrides } from "@aikuora/ui";
import { useId, useState } from "react";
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

/**
 * A live example with its source. Its own controls choose the theme it draws in, neutral or
 * Aikuora's, and the accent, among the prototype's sixteen; the site's mode, set in the header,
 * reaches it through the theme around the page.
 */
export function Example({ of: Live, title }: ExampleProps): ReactElement {
  const [theme, setTheme] = useState("aikuora");
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const id = useId();
  return (
    <figure className="my-ui-6 mx-0 rounded-ui-md border border-line">
      {title === undefined ? null : (
        <figcaption className="px-ui-4 pt-ui-3 text-nav text-muted">{title}</figcaption>
      )}
      <div className="flex flex-wrap items-center gap-ui-4 px-ui-4 py-ui-3 text-nav text-ink">
        <label className="flex items-center gap-ui-2" htmlFor={`${id}-theme`}>
          Theme
          <select
            id={`${id}-theme`}
            className={SELECT}
            value={theme}
            onChange={(event) => setTheme(event.target.value)}
          >
            {THEMES.map(({ name, label }) => (
              <option key={name} value={name}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-ui-2" htmlFor={`${id}-accent`}>
          Accent
          <select
            id={`${id}-accent`}
            className={SELECT}
            value={accent}
            onChange={(event) => setAccent(event.target.value)}
          >
            <option value={DEFAULT_ACCENT}>Theme's own</option>
            {ACCENTS.map(({ id: accentId, name }) => (
              <option key={accentId} value={accentId}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Theme name={theme} tokens={accentTokens(accent)} className="p-ui-5">
        <Live />
      </Theme>
      {Live.source === undefined ? null : (
        <div className="min-w-0" dangerouslySetInnerHTML={{ __html: Live.source }} />
      )}
    </figure>
  );
}
