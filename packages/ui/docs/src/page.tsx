import { Metadata } from "@aikuora/sites/shell";
import type { ReactElement } from "react";

import { components } from "./mdx.tsx";
import { pageOf } from "./pages.ts";

/**
 * The page fills the centre of the layout: its prose keeps a reading measure, its examples and
 * tables take the whole width. The first paragraph, under its title, is its lead.
 */
const ARTICLE = "pb-ui-8 [&>h1+p]:mb-ui-6 [&>h1+p]:text-lead [&>h1+p]:leading-[1.6]";

/** A page of the documentation: what it tells the document, and its Markdown. */
export function DocPage({ slug }: { slug: string }): ReactElement {
  const page = pageOf(slug);
  if (page === undefined) {
    throw new Error(`the documentation has no page ${slug}`);
  }
  return (
    <article className={ARTICLE}>
      <Metadata title={`${page.title} · Aikuora UI`} description={page.description} />
      <page.Content components={components} />
    </article>
  );
}
