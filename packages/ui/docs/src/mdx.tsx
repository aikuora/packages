import { Link } from "@tanstack/react-router";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { Api } from "./api.tsx";
import { Example } from "./example.tsx";

/** Prose keeps a reading measure; examples, code and tables take the page's whole width. */
const MEASURE = "max-w-[44rem]";

const PROSE = `${MEASURE} my-ui-4 text-body leading-[1.7] text-muted`;

const LINK =
  "rounded-[2px] text-ink underline decoration-rule-strong underline-offset-[3px] transition-colors hover:decoration-accent-mark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/** Headings from Aikuora's type scale: light and tight at the top, calmer further down. */
const H1 = `${MEASURE} mt-0 mb-ui-4 text-(length:--ui-step-3) font-normal leading-[1.1] tracking-(--ui-tracking-heading) text-ink md:text-(length:--ui-step-4)`;
const H2 =
  "mt-ui-8 mb-ui-3 scroll-mt-24 text-(length:--ui-step-2) font-normal leading-[1.2] tracking-(--ui-tracking-heading) text-ink";
const H3 =
  "mt-ui-6 mb-ui-2 scroll-mt-24 text-title font-medium tracking-(--ui-tracking-title) text-ink";

/** A link to another page of the documentation, drawn by the router so the visit stays in the page. */
function Doc({ to, ...rest }: { to: string; children?: ReactNode }): ReactElement {
  return <Link to={to} className={LINK} {...rest} />;
}

/** The name a fenced block's language is shown by. */
const LANGUAGES: Partial<Record<string, string>> = {
  sh: "Terminal",
  ts: "TypeScript",
  tsx: "TypeScript",
  css: "CSS",
};

/**
 * A fenced block of code, highlighted when the page was built, in a frame like an example's, with
 * its language above it.
 */
function Pre(props: ComponentProps<"pre"> & { "data-language"?: string }): ReactElement {
  const language = props["data-language"];
  return (
    <div className="my-ui-5 rounded-ui-lg bg-surface-1 p-1.5 shadow-ui-1">
      {language === undefined ? null : (
        <p className="m-0 px-ui-3 pt-ui-1 pb-ui-2 text-meta text-muted">
          {LANGUAGES[language] ?? language}
        </p>
      )}
      <pre {...props} />
    </div>
  );
}

/** What a page's Markdown draws with, and the two components every page can use. */
export const components: MDXComponents = {
  Api,
  Doc,
  Example,
  a: (props) => <a className={LINK} {...props} />,
  h1: (props) => <h1 className={H1} {...props} />,
  h2: (props) => <h2 className={H2} {...props} />,
  h3: (props) => <h3 className={H3} {...props} />,
  p: (props) => <p className={PROSE} {...props} />,
  ul: (props) => <ul className={`${PROSE} list-disc pl-ui-5 marker:text-subtle`} {...props} />,
  ol: (props) => <ol className={`${PROSE} list-decimal pl-ui-5 marker:text-subtle`} {...props} />,
  li: (props) => <li className="my-ui-1 pl-ui-1" {...props} />,
  strong: (props) => <strong className="font-medium text-ink" {...props} />,
  pre: Pre,
  code: ({ className, ...props }) => <code className={className ?? "inline"} {...props} />,
};
