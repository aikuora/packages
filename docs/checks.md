# What does each check reject?

`moon run repo:check` runs every check below; `moon ci` runs those a change affects. Each fails on
what its row says.

| Check | What fails it |
|---|---|
| `format-check` | TypeScript code Oxfmt would change |
| `lint` | any Oxlint warning: a file over 400 lines without its tests, a function over 60 lines, nesting over 4, more than 5 parameters, a complexity over 10, `any`, or markup set from a string (`dangerouslySetInnerHTML`) |
| `typecheck`, `ui:typecheck`, `sites:typecheck`, `ui-docs:typecheck` | a TypeScript type error, in the repository's own tools or in a package |
| `test` | a failing test of the repository's own checks |
| `boundaries` | an import that breaks a rule of `.dependency-cruiser.mjs`: a cycle, a package importing `@aikuora/xor`, a component reaching into another component's files instead of its `index.ts`, `@aikuora/sites`' shell importing anything but React, `@aikuora/ui` and its own files (TanStack, another framework or the `docs` entry), or shipped code importing a dev dependency |
| `reasons` | a suppression of a check without its reason: a lint, type-check, coverage, jscpd, lizard or betterleaks comment without ` -- <reason>`, or an ignored vulnerability in `osv-scanner.toml` without `reason` |
| `licenses` | a production dependency of a published package whose license is outside the standards' list; the two font packages of Aikuora's theme alone may carry the SIL Open Font License, since fonts are files the package ships, not code it links |
| `colors` | a literal color (a hexadecimal, `oklch(` or another color function, a named color, or a palette class such as `bg-white`) in a file of `@aikuora/ui`'s `src/` outside `src/themes/` and its tests: every color comes from a theme's token |
| `brand` | the word "xor", in any case, in the path or the text of a file of `@aikuora/ui`'s `src/` outside `src/themes/aikuora/` and its tests |
| `complexity` | a function with a cyclomatic complexity over 10 (lizard) |
| `duplication` | a duplicated block over 50 tokens (jscpd) |
| `osv` | a known vulnerability in the lockfile |
| `secrets` | a secret anywhere in the history (betterleaks) |
| `links`, `diagrams` | a broken link between files, or a Mermaid diagram that does not compile |
| `workflows` | a workflow file actionlint rejects |
| `ui:build` | `@aikuora/ui` that does not build |
| `ui:test` | a failing test of `@aikuora/ui`, which draws its components in Chromium and reads what the browser computes |
| `sites:build`, `sites:test` | `@aikuora/sites` that does not build, or a failing test of it, which draws its shell and its documentation layout in Chromium |
| `sites:pack` | what `npm pack --dry-run` lists for `@aikuora/sites` when it holds a file that is not built output, nothing built, or an export that points to a file it would not ship |
| `ui-docs:build` | the documentation of `@aikuora/ui` that does not build into a static site; TypeScript's compiler reads the props of each component from its types here |
| `ui-docs:test` | a failing test of the documentation, which serves the built site under `/ui/` in Chromium: a page that does not load with every asset, a request outside `/ui/`, a header control that does not set the mode of the whole site, or an accessibility violation (axe) in any example, in either theme and either mode |

`node tools/checks/main.ts <check> <root>` runs the repository's own checks (`reasons`, `licenses`,
`colors`, `brand`, `complexity`, `duplication`) on any repository root, and `pack` on one package's folder: it prints one `path:line: rule: message` line
per violation and exits 0 when there is none, 1 when there are violations and 2 when the check
cannot run. Lint, complexity and duplication judge code without its tests: `*.test.*` files and
`tests/` folders.

dependency-cruiser parses TypeScript with its own TypeScript 6 (`packageExtensions` in
`pnpm-workspace.yaml`), since TypeScript 7.0's API lacks what it needs; the type check runs on
TypeScript 7.0.

## When it runs

GitHub Actions runs the same moon tasks, at four moments:

| When | Workflow | What runs | What it holds back |
|---|---|---|---|
| Every push to a pull request | `pull-request.yml` | `moon ci` over what the change affects: every check above | The pull request: its two jobs must pass before it enters `main` |
| Every pull request, when opened, pushed to or its title edited | `pull-request-title.yml` | `committed` over the subject the squash will write on `main`: the title followed by ` (#N)` | The pull request, like the two jobs above |
| Every push to `main` | `main.yml` | Saves the toolchain cache, and lets release-please update its release pull request and, once that pull request merges, tag each package and draft its Release | Nothing: the change is already on `main`, and a failure shows on its commit |
| Every night, only if `main` changed since the last successful night, or by hand | `nightly.yml` | Regardless of what changed: `check`, `coverage` and `links-external`, with `CI` unset so moon runs these tasks marked `runInCI: false` | Nothing: a failure shows on the run |
| A release, started by each release tag release-please pushes, or by hand to rehearse one | `release.yml` | `check`, with `CI` unset: every check and test, and every package built | The publication: a rehearsal publishes nothing |

The pre-commit hook formats the staged TypeScript files, runs the checks the staged files affect
and scans them for secrets; the commit-msg hook validates the message with `committed.toml`.
