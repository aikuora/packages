# ui

`@aikuora/ui`, React components that take their whole look from a theme: the neutral one when none
is set, Aikuora's when asked, or your own. It holds the theme API and the two themes so far; its
components come next.

```tsx
import "@aikuora/ui/styles.css";
import "@aikuora/ui/themes/aikuora.css";
import { Theme } from "@aikuora/ui";

<Theme name="aikuora" mode="dark">
  Everything inside draws with Aikuora's dark theme.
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

## Tasks

`moon run ui:build` writes `dist/`, the only folder npm receives besides this file, `package.json`
and `LICENSE`: tsc writes the code, and Vite with Tailwind writes `styles.css`. `moon run ui:test`
draws in Chromium and reads what the browser computes.
