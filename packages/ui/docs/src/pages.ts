import type { MDXContent } from "mdx/types";

import Button from "../button/index.mdx";
import CodeBlock from "../code-block/index.mdx";
import Command from "../command/index.mdx";
import Dialog from "../dialog/index.mdx";
import Example from "../example/index.mdx";
import Facts from "../facts/index.mdx";
import Field from "../field/index.mdx";
import Frame from "../frame/index.mdx";
import Kbd from "../kbd/index.mdx";
import Menu from "../menu/index.mdx";
import ModeSwitch from "../mode-switch/index.mdx";
import NavList from "../nav-list/index.mdx";
import Pill from "../pill/index.mdx";
import Prose from "../prose/index.mdx";
import ReferenceTable from "../reference-table/index.mdx";
import ScrollArea from "../scroll-area/index.mdx";
import Showcase from "../showcase/index.mdx";
import Start from "../start/index.mdx";
import Surface from "../surface/index.mdx";
import Swatch from "../swatch/index.mdx";
import Tabs from "../tabs/index.mdx";
import Theming from "../theming/index.mdx";
import Toc from "../toc/index.mdx";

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
        slug: "field",
        title: "Field",
        description: "A control with its label, its description and why its value was refused.",
        Content: Field,
      },
      {
        slug: "surface",
        title: "Surface",
        description: "A region lifted off the ground by one fill step.",
        Content: Surface,
      },
      {
        slug: "scroll-area",
        title: "ScrollArea",
        description: "A region that scrolls with no bar, fading at an edge with more beyond it.",
        Content: ScrollArea,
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
      {
        slug: "tabs",
        title: "Tabs",
        description: "Panels shown one at a time, each named by a tab.",
        Content: Tabs,
      },
      {
        slug: "dialog",
        title: "Dialog",
        description: "A box over the page that asks for one thing before it goes on.",
        Content: Dialog,
      },
      {
        slug: "menu",
        title: "Menu",
        description: "A list of actions or choices a button opens.",
        Content: Menu,
      },
      {
        slug: "command",
        title: "Command",
        description: "A command palette: a search over a list of results, in a dialog.",
        Content: Command,
      },
      {
        slug: "toc",
        title: "Toc",
        description: "The index of a page, the section in view marked as it scrolls.",
        Content: Toc,
      },
      {
        slug: "kbd",
        title: "Kbd",
        description: "A key to press, or keys pressed together, drawn as caps.",
        Content: Kbd,
      },
      {
        slug: "swatch",
        title: "Swatch",
        description: "A dot of an accent, beside its name.",
        Content: Swatch,
      },
      {
        slug: "mode-switch",
        title: "ModeSwitch",
        description: "The choice of the mode, dark or light, as a moon and a sun.",
        Content: ModeSwitch,
      },
      {
        slug: "nav-list",
        title: "NavList",
        description: "A site's list of pages, in groups, the visitor's page raised.",
        Content: NavList,
      },
      {
        slug: "prose",
        title: "Prose",
        description: "Long-form text, such as a page written in Markdown, in the theme's type.",
        Content: Prose,
      },
      {
        slug: "code-block",
        title: "CodeBlock",
        description: "A block of code in a frame, with what it is above it.",
        Content: CodeBlock,
      },
      {
        slug: "example",
        title: "Example",
        description: "A live example with its source, in two tabs under a title.",
        Content: Example,
      },
      {
        slug: "reference-table",
        title: "ReferenceTable",
        description: "A table of reference data, such as a component's props.",
        Content: ReferenceTable,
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
