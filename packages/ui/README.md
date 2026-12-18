# ui

`@aikuora/ui`, React components that take their whole look from a theme: the neutral one when none
is set, Aikuora's when asked, or your own.

```tsx
import "@aikuora/ui/styles.css";
import "@aikuora/ui/themes/aikuora.css";
import { Button, Theme } from "@aikuora/ui";

<Theme name="aikuora" mode="dark">
  <Button.Root variant="primary">Approve</Button.Root>
</Theme>;
```

## The theme API

The theme is a set of CSS custom properties, `--ui-*`: every color, font, space and radius a
component draws is one of them (`tokenNames` lists them all, typed). A theme declares every token,
so a nested theme never inherits a value from the one around it.

- **The neutral theme** is in `styles.css` and draws wherever no theme is set: plain greys, one
  calm blue and the system's fonts.
- **Aikuora's theme**, `themes/aikuora.css`, holds System v2's tokens in dark and light, loads
  Hanken Grotesk and Fragment Mono, and carries the status colors: success in Moss, failure in
  Oxide, waiting in Ochre.
- **`Theme`** sets `data-ui-theme` and `data-ui-mode` on the element it draws, and any token through
  `tokens`, for its subtree only. A nested `Theme` overrides the one around it, and one that sets
  only the mode keeps the theme, and the reverse. The mode, `dark` or `light`, is set apart from
  the theme, and every theme works in both; a theme's default mode is dark for Aikuora's and light
  for the neutral one.
- **`theme.css`** maps the tokens into a Tailwind 4 builder's namespaces with `@theme inline`, so
  inside a nested `Theme` a builder's `bg-surface-1`, `text-ink`, `rounded-ui-md` or `p-ui-4` draws
  that theme's token.

The classes in `styles.css` carry Tailwind's `ak` prefix and sit in the `components` layer, so a
builder's own utilities override them; Tailwind's own variables in it (`--ak-*`, `--tw-*`) are not
part of the theme API.

## What it holds

- **Primitives:** `Surface`, `Text`, `Stack`, `Hidden` and `ScrollArea`, a region that scrolls with
  no bar drawn, fading at an edge with more beyond it and keeping its current item in view. Inside
  the package, the pieces every component composes and none draws privately live in
  `src/primitives/` too: the field surface (`field`, with its refused and disabled states, `bare`
  for a field that is a surface's own), the overlay surface (`overlay`), the scrim, the option row
  (`option`), the group label, the caption and a control's label (`label`), the hint or error under
  a control (`message`), the separator, the segmented group (`segmented`), the focus ring (`focus`)
  and the glyphs (`icon`).
- **Components, made of parts under one name:** `Button` (`Root`, `Icon`), `Facts` (`Root`, `Item`,
  `Label`, `Value`), `Pill` (`Root`) and `Frame` (`Root`, `Header`, `Logo`, `Content`).
- **New in 0.2.0, for documentation sites and any page that needs them:** `Field`, a control with its
  label, its description and why its value was refused (`Root`, `Label`, `Control`, `Description`,
  `Error`), `Tabs` (`Root`, `List`, `Tab`, `Panel`), `Dialog` (`Root`, `Trigger`, `Popup`, `Title`,
  `Description`, `Close`, `Footer`),
  `Menu` (`Root`, `Trigger`, `Popup`, `Item`, `Group`, `GroupLabel`, `RadioGroup`, `RadioItem`,
  `Separator`, `TriggerIcon`), `Command`, a command palette over a `Dialog` (`Root`, `Trigger`,
  `SearchTrigger`, `Popup`, `Input`, `List`, `Group`, `GroupLabel`, `Collection`, `Item`,
  `ItemLabel`, `ItemDetail`, `Empty`, `Footer`), `Toc`, the index of a page that marks the section in
  view (`Root`, `Title`, `List`, `Item`), `Kbd`, a key or keys pressed together (`Root`, `Group`),
  `Swatch`, a dot of an accent (`Root`), `ModeSwitch`, the choice of dark or light (`Root`), and
  `NavList`, a site's list of pages (`Root`, `Group`, `Title`, `List`, `Item`, `Toggle`), and what
  a page of documentation is made of: `Prose` (`Root`, `Heading`, `Paragraph`, `List`, `Item`,
  `Strong`, `Link`, `Code`), `CodeBlock` (`Root`, `Label`, `Pre`), `Example`, a live example with its
  source (`Root`, `Preview`, `Code`), and `ReferenceTable`, for API and reference data (`Root`,
  `Head`, `Column`, `Group`, `Row`, `Name`, `Note`, `Cell`, `Detail`, `Code`, `Type`, `None`). `Button`
  gains `square`, and `Frame` gains `Brand`, `Name` and `Link` for a site's header. A popup is drawn
  at the end of the document, yet in the theme, the mode and the overrides around its trigger.

Each part takes `render` to draw another element, and a `className` that wins over its own classes.
Every interactive part is usable by keyboard and draws a visible focus; every text reaches WCAG AA
contrast in both themes and both modes; a `Pill` shows its status with a mark of its own shape, never
by color alone. A component imports another only through that component's `index.ts`, and no module
imports a Xor package.

## Tasks

`moon run ui:build` writes `dist/`, the only folder npm receives besides this file, `package.json`
and `LICENSE`: tsc writes the code, and Vite with Tailwind writes `styles.css`. `moon run ui:test`
draws the components in Chromium and reads what the browser computes.

The package's documentation is `@aikuora/ui-docs`, in [docs](docs): a static site built with
`@aikuora/sites`, which `moon run ui-docs:dev` serves and `moon run ui-docs:build` writes, ready to be
served under `/ui/`. Each page's examples are in its `examples.tsx`, and its tables of props are
read from this package's types when the site is built.
