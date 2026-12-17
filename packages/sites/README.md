# sites

`@aikuora/sites`, what every Aikuora site shares beyond the components of `@aikuora/ui`: its shell
and the layout of its documentation. It is built to be released like `@aikuora/ui`, and is not on npm
yet: it has no npm package, trusted publisher or release-please entry until a site first needs it.

## What it holds

- **`@aikuora/sites/shell`**, plain React that knows no router and no framework: `Shell`, the frame
  with the site's name and logo, its navigation and its controls above the page, drawn with
  `@aikuora/ui`'s `Frame`; `Metadata`, which tells the document the page's title, description and
  address; and `ModeControl`, the one control of the site's mode, a moon and a sun. The links and
  the page's metadata come in as props, and a site with a router passes the component that draws
  its links. A rule of `.dependency-cruiser.mjs` keeps it so: the shell imports only React,
  `@aikuora/ui` and its own files.
- **`@aikuora/sites/docs`**, the documentation layout, built on TanStack Start, whose packages are
  optional peer dependencies the shell never needs: `DocsDocument`, the HTML document of the site,
  and `DocsLayout`, which draws Aikuora's theme in the mode the header's control sets for the whole
  site (kept between visits), the shell, a sidebar of the pages, which a menu button in the header
  opens on a narrow screen, and the page.
- **`@aikuora/sites/styles.css`**, the compiled styles of both, with Tailwind's `sk` prefix, in the
  `components` layer.

It needs `@aikuora/ui` and React 19 as peer dependencies, so the site and the kit share one theme.

## Tasks

`moon run sites:build` writes `dist/`, the only folder npm would receive besides this file,
`package.json` and `LICENSE`: tsc writes the code, and Vite with Tailwind writes `styles.css`.
`moon run sites:pack` checks what `npm pack --dry-run` lists, and `moon run sites:test` draws the
shell and the layout in Chromium.
