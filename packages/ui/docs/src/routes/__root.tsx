import { DocsDocument, DocsLayout } from "@aikuora/sites/docs";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SECTIONS } from "../pages.ts";
import styles from "../styles.css?url";

const BRAND = { name: "Aikuora UI", href: "/" };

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
