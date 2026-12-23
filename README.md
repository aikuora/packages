# Packages

`@aikuora/ui` and `@aikuora/sites` now live in [Kit](https://github.com/aikuora/kit), in its
`packages/ui` and `packages/sites` folders, which builds, tests and releases them. This repository
is kept read-only for its history, and it releases nothing.

What it still holds is under the [Apache-2.0 license](LICENSE), for the people and agents who read
it: the two packages as they were when they moved, and the devtools, checks, git hooks and workflows
that judge every change. The names and logos stay Aikuora's: [TRADEMARKS.md](TRADEMARKS.md).

## How to run it

Install proto and the C toolchain with git (on a Mac, `xcode-select --install`). The repository
installs everything else, Node and pnpm included. Every command runs from the repository's root and
works as written in a clean clone.

Install every pinned tool, the Node devtools and the git hooks:

```sh
proto install && moon run repo:setup
```

Run every check, changed or not:

```sh
moon run repo:check
```

Format the TypeScript code:

```sh
moon run repo:format
```

| Other task | Command |
|---|---|
| Run the checks a change affects, as the CI does | `moon ci` |
| Run the tests of the repository's own checks | `moon run repo:test` |
| Measure the tests' line coverage | `moon run repo:coverage` |
| Build `@aikuora/ui` into `packages/ui/dist`, what npm receives | `moon run ui:build` |
| Serve the documentation of `@aikuora/ui` while you edit it | `moon run ui-docs:dev` |
| Build the documentation into a static site, to serve under `/ui/` | `moon run ui-docs:build` |
| Run the pull-request workflow in containers, as GitHub would for a pull request to `main` | `act pull_request` |

proto ignores the plugins of `.prototools` in a folder it does not trust, so the first `proto
install` installs only proto's built-in tools; `moon run repo:setup` trusts the repository with
`proto trust` and installs the rest.

## Units

| Unit | Folder | What it does |
|---|---|---|
| [ui](packages/ui/README.md) | `packages/ui` | `@aikuora/ui`: React components that take their whole look from a theme; its documentation is the private project `@aikuora/ui-docs`, in `packages/ui/docs` |
| [sites](packages/sites/README.md) | `packages/sites` | `@aikuora/sites`: what every Aikuora site shares, its shell and its documentation layout |

`tools/checks` holds the repository's own checks.

## Documentation

| Document | What it answers |
|---|---|
| [docs/checks.md](docs/checks.md) | What does each check reject, when does the CI run it, and how do the hooks run them? |
| [docs/releases.md](docs/releases.md) | Where is a package released? |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How do I propose a change? |
| [TRADEMARKS.md](TRADEMARKS.md) | What may I do with Aikuora's names and logos? |
