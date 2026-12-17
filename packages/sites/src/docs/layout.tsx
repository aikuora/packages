import { Theme } from "@aikuora/ui";
import type { TokenOverrides } from "@aikuora/ui";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { ModeControl, Shell } from "../shell/index.ts";
import type { LinkProps, ShellProps } from "../shell/index.ts";
import { MenuButton, useMenu } from "./menu.tsx";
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

/** A documentation site is as wide as a wide screen: the sidebar, then the page. */
const TOKENS: TokenOverrides = { "--ui-page-width": "1440px" };

const LINK =
  "sk:block sk:rounded-ui-sm sk:px-ui-3 sk:py-[6px] sk:text-nav sk:text-muted sk:no-underline sk:transition-colors sk:duration-(--ui-duration-fast) sk:hover:bg-hover sk:hover:text-ink sk:aria-[current=page]:bg-surface-2 sk:aria-[current=page]:font-medium sk:aria-[current=page]:text-ink sk:aria-[current=page]:shadow-ui-1 sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus sk:max-md:py-ui-2 sk:max-md:text-body";

/**
 * The pages' list: a sidebar that stays in view on a wide screen; on a narrow one, hidden until the
 * header's menu button opens it as a sheet under the header.
 */
const SIDEBAR =
  "sk:hidden sk:md:sticky sk:md:top-[calc(var(--ui-nav-height)_+_var(--ui-space-6))] sk:md:block sk:md:max-h-[calc(100dvh_-_var(--ui-nav-height)_-_var(--ui-space-8))] sk:md:self-start sk:md:overflow-y-auto sk:max-md:data-open:fixed sk:max-md:data-open:inset-x-0 sk:max-md:data-open:top-(--ui-nav-height) sk:max-md:data-open:bottom-0 sk:max-md:data-open:z-20 sk:max-md:data-open:block sk:max-md:data-open:overflow-y-auto sk:max-md:data-open:bg-bg sk:max-md:data-open:px-(--ui-gutter) sk:max-md:data-open:pt-ui-4 sk:max-md:data-open:pb-ui-7";

/** The shell's link, drawn by the router so a visit to another page stays in the page. */
function RouterLink({ href, ...rest }: LinkProps): ReactElement {
  return <Link to={href} {...rest} />;
}

const sameAddress = (a: string, b: string): boolean =>
  a.replace(/\/$/, "") === b.replace(/\/$/, "");

function Sections({ sections, pathname }: { sections: readonly DocsSection[]; pathname: string }) {
  return sections.map((section) => (
    <section key={section.title} className="sk:mb-ui-6 sk:last:mb-0">
      <p className="sk:m-0 sk:mb-ui-2 sk:px-ui-3 sk:text-meta sk:font-medium sk:text-muted">
        {section.title}
      </p>
      <ul className="sk:m-0 sk:grid sk:list-none sk:gap-px sk:p-0">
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
  ));
}

/**
 * The layout of an Aikuora documentation site: Aikuora's theme in the mode the header's one control
 * sets for the whole site, the shell, the pages' list as a sidebar (behind a menu button on a
 * narrow screen), and the page. It draws with TanStack Router, which the site that uses it provides.
 */
export function DocsLayout({ brand, sections, children }: DocsLayoutProps): ReactElement {
  const [mode, setMode] = useMode();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const menu = useMenu(pathname);
  return (
    <Theme name="aikuora" mode={mode} tokens={TOKENS}>
      <Shell
        brand={brand}
        link={RouterLink}
        actions={
          <>
            <ModeControl mode={mode} onModeChange={setMode} />
            <MenuButton menu={menu} />
          </>
        }
      >
        <div className="sk:md:grid sk:md:grid-cols-[13rem_minmax(0,1fr)] sk:md:gap-ui-7 sk:lg:gap-ui-8">
          <nav
            id={menu.id}
            aria-label="Documentation"
            data-open={menu.open ? "" : undefined}
            className={SIDEBAR}
            onKeyDown={menu.onKeyDown}
          >
            <Sections sections={sections} pathname={pathname} />
          </nav>
          <div className="sk:min-w-0">{children}</div>
        </div>
      </Shell>
    </Theme>
  );
}
