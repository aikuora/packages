import type { MDXContent } from "mdx/types";

import AccessList from "../access-list/index.mdx";
import ActionItem from "../action-item/index.mdx";
import AppBar from "../app-bar/index.mdx";
import Avatar from "../avatar/index.mdx";
import BarChart from "../bar-chart/index.mdx";
import Breadcrumbs from "../breadcrumbs/index.mdx";
import Button from "../button/index.mdx";
import CodeBlock from "../code-block/index.mdx";
import Command from "../command/index.mdx";
import ConnectionMap from "../connection-map/index.mdx";
import Count from "../count/index.mdx";
import Dialog from "../dialog/index.mdx";
import Disclosure from "../disclosure/index.mdx";
import Example from "../example/index.mdx";
import Facts from "../facts/index.mdx";
import Field from "../field/index.mdx";
import Flow from "../flow/index.mdx";
import FocusLayout from "../focus-layout/index.mdx";
import Frame from "../frame/index.mdx";
import Glyphs from "../glyphs/index.mdx";
import Kbd from "../kbd/index.mdx";
import KeyCard from "../key-card/index.mdx";
import Menu from "../menu/index.mdx";
import Meter from "../meter/index.mdx";
import ModeSwitch from "../mode-switch/index.mdx";
import NavList from "../nav-list/index.mdx";
import Notice from "../notice/index.mdx";
import PageHeader from "../page-header/index.mdx";
import Panel from "../panel/index.mdx";
import Pill from "../pill/index.mdx";
import Prose from "../prose/index.mdx";
import Quote from "../quote/index.mdx";
import ReferenceTable from "../reference-table/index.mdx";
import ScrollArea from "../scroll-area/index.mdx";
import Showcase from "../showcase/index.mdx";
import Start from "../start/index.mdx";
import Stat from "../stat/index.mdx";
import Statement from "../statement/index.mdx";
import Status from "../status/index.mdx";
import Steps from "../steps/index.mdx";
import Surface from "../surface/index.mdx";
import Swatch from "../swatch/index.mdx";
import Tabs from "../tabs/index.mdx";
import TagList from "../tag-list/index.mdx";
import Theming from "../theming/index.mdx";
import Tile from "../tile/index.mdx";
import Timeline from "../timeline/index.mdx";
import Toc from "../toc/index.mdx";
import Trail from "../trail/index.mdx";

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
    title: "Application",
    pages: [
      {
        slug: "glyphs",
        title: "Glyphs",
        description: "The small drawings beside words: things, signs and controls.",
        Content: Glyphs,
      },
      {
        slug: "status",
        title: "Status",
        description: "A state as a round mark of its own shape, alone or with its words.",
        Content: Status,
      },
      {
        slug: "tile",
        title: "Tile",
        description: "A small lit square that stands for a system, an app or a kind of fact.",
        Content: Tile,
      },
      {
        slug: "avatar",
        title: "Avatar",
        description: "A person, as their initials in a small round chip.",
        Content: Avatar,
      },
      {
        slug: "count",
        title: "Count",
        description: "How many there are, as a number in a small pill.",
        Content: Count,
      },
      {
        slug: "app-bar",
        title: "AppBar",
        description: "The bar across the top of an app: who it is, its sections and its tools.",
        Content: AppBar,
      },
      {
        slug: "page-header",
        title: "PageHeader",
        description: "A page's title as a sentence about its state, with what it is for.",
        Content: PageHeader,
      },
      {
        slug: "panel",
        title: "Panel",
        description: "A region of a page with a small head, a link onward and its body.",
        Content: Panel,
      },
      {
        slug: "breadcrumbs",
        title: "Breadcrumbs",
        description: "Where a page sits: the places above it, then the page.",
        Content: Breadcrumbs,
      },
      {
        slug: "focus-layout",
        title: "FocusLayout",
        description: "A page given whole to one task, its decision held at the foot.",
        Content: FocusLayout,
      },
      {
        slug: "action-item",
        title: "ActionItem",
        description: "One thing that needs the person, with the action that settles it.",
        Content: ActionItem,
      },
      {
        slug: "flow",
        title: "Flow",
        description: "The way something travels, stop by stop, with what crosses between them.",
        Content: Flow,
      },
      {
        slug: "tag-list",
        title: "TagList",
        description: "The pieces of something, such as the data an action sends, as named chips.",
        Content: TagList,
      },
      {
        slug: "statement",
        title: "Statement",
        description: "One plain sentence about something, with a glyph and a line under it.",
        Content: Statement,
      },
      {
        slug: "quote",
        title: "Quote",
        description: "Someone else's words, quoted and attributed.",
        Content: Quote,
      },
      {
        slug: "disclosure",
        title: "Disclosure",
        description: "Detail folded away under one line, open on demand.",
        Content: Disclosure,
      },
      {
        slug: "key-card",
        title: "KeyCard",
        description: "A key as an object with a state: sealed, missing or being revoked.",
        Content: KeyCard,
      },
      {
        slug: "access-list",
        title: "AccessList",
        description: "Who can read something, party by party, each with its answer.",
        Content: AccessList,
      },
      {
        slug: "notice",
        title: "Notice",
        description: "A line of words about a state, on a faint tint of its status.",
        Content: Notice,
      },
      {
        slug: "stat",
        title: "Stat",
        description: "One figure a page reports, with what it is and what explains it.",
        Content: Stat,
      },
      {
        slug: "bar-chart",
        title: "BarChart",
        description: "How much there was in each of a few periods, as thin bars.",
        Content: BarChart,
      },
      {
        slug: "meter",
        title: "Meter",
        description: "How much of a limit is used, warning as it nears it.",
        Content: Meter,
      },
      {
        slug: "steps",
        title: "Steps",
        description: "A short sequence and where the person is in it.",
        Content: Steps,
      },
      {
        slug: "timeline",
        title: "Timeline",
        description: "What happened, as moments on one rail, newest first.",
        Content: Timeline,
      },
      {
        slug: "trail",
        title: "Trail",
        description: "How one action went, as a short chain of steps.",
        Content: Trail,
      },
      {
        slug: "connection-map",
        title: "ConnectionMap",
        description: "Where something reaches, through a hub, each line drawn by its state.",
        Content: ConnectionMap,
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
