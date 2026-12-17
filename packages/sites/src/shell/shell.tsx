import { Frame } from "@aikuora/ui";
import type { ReactElement, ReactNode } from "react";

import { Anchor } from "./link.tsx";
import type { LinkComponent, NavLink } from "./link.tsx";

export interface ShellProps {
  /** The site's name, where it leads and, if it has one, its logo. */
  brand: { name: string; href: string; logo?: ReactNode };
  /** The header's navigation. */
  links?: readonly NavLink[];
  /** Controls at the header's end. */
  actions?: ReactNode;
  /** Draws each link; an anchor unless the site's router gives its own. */
  link?: LinkComponent;
  children?: ReactNode;
}

const LINK =
  "sk:rounded-ui-sm sk:text-ink sk:no-underline sk:hover:underline sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus";

/**
 * The frame every Aikuora site shares: a header with the site's name, its navigation and its
 * controls, above the page. Plain React: the site passes its links, and the component that draws
 * them when its router has one.
 */
export function Shell({
  brand,
  links = [],
  actions,
  link: Link = Anchor,
  children,
}: ShellProps): ReactElement {
  return (
    <Frame.Root>
      <Frame.Header>
        <Frame.Logo>
          <Link href={brand.href} className={`${LINK} sk:inline-flex sk:items-center sk:gap-ui-2`}>
            {brand.logo}
            <span className="sk:text-title sk:font-semibold">{brand.name}</span>
          </Link>
        </Frame.Logo>
        {links.length === 0 ? null : (
          <nav aria-label="Main">
            <ul className="sk:m-0 sk:flex sk:list-none sk:gap-ui-4 sk:p-0 sk:text-nav">
              {links.map(({ label, href, current }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={LINK}
                    aria-current={current === true ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="sk:ml-auto sk:flex sk:items-center sk:gap-ui-3">{actions}</div>
      </Frame.Header>
      <Frame.Content>{children}</Frame.Content>
    </Frame.Root>
  );
}
