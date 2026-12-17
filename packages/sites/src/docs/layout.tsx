import { Theme } from "@aikuora/ui";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { ModeControl, Shell } from "../shell/index.ts";
import type { LinkProps, ShellProps } from "../shell/index.ts";
import { useMode } from "./mode.ts";

export interface DocsSection {
  title: string;
  links: readonly { label: string; href: string }[];
}

export interface DocsLayoutProps {
  brand: ShellProps["brand"];
  /** The sidebar: each section of pages, in order. */
  sections: readonly DocsSection[];
  children?: ReactNode;
}

const LINK =
  "sk:block sk:rounded-ui-sm sk:px-ui-2 sk:py-ui-1 sk:text-nav sk:text-muted sk:no-underline sk:hover:text-ink sk:aria-[current=page]:bg-surface-2 sk:aria-[current=page]:text-ink sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus";

/** The shell's link, drawn by the router so a visit to another page stays in the page. */
function RouterLink({ href, ...rest }: LinkProps): ReactElement {
  return <Link to={href} {...rest} />;
}

const sameAddress = (a: string, b: string): boolean =>
  a.replace(/\/$/, "") === b.replace(/\/$/, "");

/**
 * The layout of an Aikuora documentation site: Aikuora's theme in the mode the header's one control
 * sets for the whole site, the shell, the pages' list as a sidebar, and the page. It draws with
 * TanStack Router, which the site that uses it provides.
 */
export function DocsLayout({ brand, sections, children }: DocsLayoutProps): ReactElement {
  const [mode, setMode] = useMode();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <Theme name="aikuora" mode={mode}>
      <Shell
        brand={brand}
        link={RouterLink}
        actions={<ModeControl mode={mode} onModeChange={setMode} />}
      >
        <div className="sk:grid sk:gap-ui-7 sk:md:grid-cols-[14rem_minmax(0,1fr)]">
          <nav aria-label="Documentation">
            {sections.map((section) => (
              <section key={section.title} className="sk:mb-ui-5">
                <p className="sk:m-0 sk:mb-ui-2 sk:px-ui-2 sk:text-meta sk:text-muted sk:uppercase">
                  {section.title}
                </p>
                <ul className="sk:m-0 sk:list-none sk:p-0">
                  {section.links.map(({ label, href }) => (
                    <li key={href}>
                      <RouterLink
                        href={href}
                        className={LINK}
                        aria-current={sameAddress(pathname, href) ? "page" : undefined}
                      >
                        {label}
                      </RouterLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
          <div className="sk:min-w-0">{children}</div>
        </div>
      </Shell>
    </Theme>
  );
}
