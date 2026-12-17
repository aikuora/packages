import { DocsDocument, DocsLayout } from "@aikuora/sites/docs";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SECTIONS } from "../pages.ts";
import styles from "../styles.css?url";
import { Wordmark } from "../wordmark.tsx";

/** Aikuora's wordmark, with the name of the package beside it. */
const BRAND = { name: "UI", href: "/", logo: <Wordmark /> };

const sections = SECTIONS.map(({ title, pages }) => ({
  title,
  links: pages.map((page) => ({ label: page.title, href: `/${page.slug}${page.slug ? "/" : ""}` })),
}));

export const Route = createRootRoute({
  head: () => ({ links: [{ rel: "stylesheet", href: styles }] }),
  shellComponent: ({ children }: { children: ReactNode }) => (
    <DocsDocument>{children}</DocsDocument>
  ),
  component: () => (
    <DocsLayout brand={BRAND} sections={sections}>
      <Outlet />
    </DocsLayout>
  ),
});
