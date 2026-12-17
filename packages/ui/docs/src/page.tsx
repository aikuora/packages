import { Metadata } from "@aikuora/sites/shell";
import type { ReactElement } from "react";

import { components } from "./mdx.tsx";
import { pageOf } from "./pages.ts";

/** A page of the documentation: what it tells the document, and its Markdown. */
export function DocPage({ slug }: { slug: string }): ReactElement {
  const page = pageOf(slug);
  if (page === undefined) {
    throw new Error(`the documentation has no page ${slug}`);
  }
  return (
    <article>
      <Metadata title={`${page.title} · Aikuora UI`} description={page.description} />
      <page.Content components={components} />
    </article>
  );
}
