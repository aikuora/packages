import type { MDXContent } from "mdx/types";

import Button from "../button/index.mdx";
import Facts from "../facts/index.mdx";
import Frame from "../frame/index.mdx";
import Pill from "../pill/index.mdx";
import Showcase from "../showcase/index.mdx";
import Start from "../start/index.mdx";
import Surface from "../surface/index.mdx";
import Theming from "../theming/index.mdx";

export interface Page {
  /** The page's path under the site, with no slashes around it; empty for the start page. */
  slug: string;
  title: string;
  description: string;
  Content: MDXContent;
}

export interface Section {
  title: string;
  pages: readonly Page[];
}

export const SECTIONS: readonly Section[] = [
  {
    title: "Guides",
    pages: [
      {
        slug: "",
        title: "Start",
        description: "Install @aikuora/ui, import its styles and draw your first component.",
        Content: Start,
      },
      {
        slug: "theming",
        title: "Theming",
        description: "How a theme and a mode set every color, font, space and radius.",
        Content: Theming,
      },
    ],
  },
  {
    title: "Components",
    pages: [
      {
        slug: "button",
        title: "Button",
        description: "A button, with variants, sizes and a loading state.",
        Content: Button,
      },
      {
        slug: "surface",
        title: "Surface",
        description: "A region lifted off the ground by one fill step.",
        Content: Surface,
      },
      {
        slug: "facts",
        title: "Facts",
        description: "A list of labelled facts, such as what a change will do.",
        Content: Facts,
      },
      {
        slug: "pill",
        title: "Pill",
        description: "A status shown with a mark and words, never by color alone.",
        Content: Pill,
      },
      {
        slug: "frame",
        title: "Frame",
        description: "A page: its header with a slot for a logo, above its content.",
        Content: Frame,
      },
    ],
  },
  {
    title: "Showcase",
    pages: [
      {
        slug: "showcase",
        title: "Approval page",
        description: "The page where a person approves an effect, built on the package.",
        Content: Showcase,
      },
    ],
  },
];

export const PAGES: readonly Page[] = SECTIONS.flatMap((section) => section.pages);

export function pageOf(slug: string): Page | undefined {
  return PAGES.find((page) => page.slug === slug);
}
