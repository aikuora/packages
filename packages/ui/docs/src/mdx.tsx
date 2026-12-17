import { Link } from "@tanstack/react-router";
import type { MDXComponents } from "mdx/types";
import type { ReactElement, ReactNode } from "react";

import { Api } from "./api.tsx";
import { Example } from "./example.tsx";

const PROSE = "my-ui-4 text-body leading-relaxed text-ink";

const LINK = "text-ink underline underline-offset-2 hover:text-accent-mark";

/** A link to another page of the documentation, drawn by the router so the visit stays in the page. */
function Doc({ to, ...rest }: { to: string; children?: ReactNode }): ReactElement {
  return <Link to={to} className={LINK} {...rest} />;
}

/** What a page's Markdown draws with, and the two components every page can use. */
export const components: MDXComponents = {
  Api,
  Doc,
  Example,
  a: (props) => <a className={LINK} {...props} />,
  h1: (props) => <h1 className="mt-0 mb-ui-4 text-title font-semibold text-ink" {...props} />,
  h2: (props) => <h2 className="mt-ui-8 mb-ui-3 text-lead font-semibold text-ink" {...props} />,
  h3: (props) => <h3 className="mt-ui-6 mb-ui-2 text-body font-semibold text-ink" {...props} />,
  p: (props) => <p className={PROSE} {...props} />,
  ul: (props) => <ul className={`${PROSE} list-disc pl-ui-5`} {...props} />,
  ol: (props) => <ol className={`${PROSE} list-decimal pl-ui-5`} {...props} />,
  code: (props) => <code className="font-code text-meta" {...props} />,
};
