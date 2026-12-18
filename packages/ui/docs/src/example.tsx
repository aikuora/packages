import { usePreview } from "@aikuora/sites/docs";
import { Button, Hidden, Tabs, Theme } from "@aikuora/ui";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactElement } from "react";

/** An example: a component of the examples module, which the build gave its `source`. */
export type ExampleOf = (() => ReactElement) & { source: string };

export interface ExampleProps {
  of: ExampleOf;
  /** What the example shows, above it. */
  title?: string;
}

/** The stage an example draws on: its theme's own ground, a step below the frame around it. */
const PREVIEW =
  "flex min-h-36 flex-wrap items-center justify-center rounded-ui-md p-ui-6 shadow-ui-well sm:p-ui-7";

/** How long the copy button says it copied. */
const SAID = 2000;

/** Copies the example's source, and says so to the eye and to a screen reader. */
function useCopy(text: string): [boolean, () => void] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = () => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), SAID);
    });
  };
  return [copied, copy];
}

/** The source as text, for the clipboard: the highlighted HTML without its marks. */
function plain(html: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  return parsed.body.textContent ?? "";
}

/**
 * A live example with its source, in two tabs: the preview, drawn in the theme and the accent the
 * header's selector chose for every example, and the code, with a button that copies it. The
 * site's mode, set in the header too, reaches it through the theme around the page.
 */
export function Example({ of: Live, title }: ExampleProps): ReactElement {
  const { theme, tokens } = usePreview();
  const titleId = useId();
  const [tab, setTab] = useState("preview");
  const [source, setSource] = useState("");
  useEffect(() => setSource(plain(Live.source)), [Live.source]);
  const [copied, copy] = useCopy(source);
  return (
    <figure
      aria-labelledby={title === undefined ? undefined : titleId}
      className="mx-0 my-ui-6 rounded-ui-lg bg-surface-1 p-1.5 shadow-ui-1"
    >
      <Tabs.Root value={tab} onValueChange={(value: string) => setTab(value)} className="gap-1.5">
        <div className="relative flex flex-wrap items-center justify-between gap-x-ui-5 gap-y-ui-2 pt-ui-1 pr-ui-1 pb-0.5 pl-ui-3">
          {title === undefined ? null : (
            <p id={titleId} className="m-0 text-nav font-medium text-ink">
              {title}
            </p>
          )}
          <div className="ml-auto flex items-center gap-ui-2">
            {tab === "code" ? (
              <Button.Root variant="ghost" size="sm" onClick={copy}>
                {copied ? "Copied" : "Copy code"}
              </Button.Root>
            ) : null}
            <Tabs.List aria-label={title === undefined ? "Example" : `${title}: preview or code`}>
              <Tabs.Tab value="preview">Preview</Tabs.Tab>
              <Tabs.Tab value="code">Code</Tabs.Tab>
            </Tabs.List>
          </div>
          <Hidden role="status">{copied ? "Copied" : ""}</Hidden>
        </div>
        <Tabs.Panel value="preview">
          <Theme name={theme} tokens={tokens} className={PREVIEW}>
            <Live />
          </Theme>
        </Tabs.Panel>
        <Tabs.Panel value="code" keepMounted>
          <div className="min-w-0" dangerouslySetInnerHTML={{ __html: Live.source }} />
        </Tabs.Panel>
      </Tabs.Root>
    </figure>
  );
}
