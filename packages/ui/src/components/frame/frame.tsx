import type { ReactElement } from "react";

import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { content, header, logo, root } from "./frame.variants.ts";

export type RootProps = PartProps<"div">;

/** A page: its `Header`, with the logo, above its `Content`, on the theme's ground. */
export function Root(props: RootProps): ReactElement {
  return usePart("div", root(), props);
}

export type HeaderProps = PartProps<"header">;

/** The strip across the top of the page. */
export function Header(props: HeaderProps): ReactElement {
  return usePart("header", header(), props);
}

export type LogoProps = PartProps<"div">;

/** The slot for the page's logo: whatever is placed in it is drawn in the theme's ink. */
export function Logo(props: LogoProps): ReactElement {
  return usePart("div", logo(), props);
}

export type ContentProps = PartProps<"main">;

/** The page's main content, centered at the theme's page width. */
export function Content(props: ContentProps): ReactElement {
  return usePart("main", content(), props);
}
