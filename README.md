# operatem

A command line tool for a metarepo: a git repo whose `submodules/` directory holds other repos as git submodules, each one a project of its own. operatem adds the commands git itself is missing: see the state of every repo at once, bring them all current, commit across them, and push them in the right order.

```sh
pnpm add -D operatem
```

```sh
operatem status                  # where am I?
operatem sync                    # bring everything current
# ... edit files in one or more submodules ...
operatem commit -m "message"     # commit each changed submodule, then the metarepo
operatem push                    # push the submodules, then the metarepo
```

## Docs

The docs are at [operatem.hello10.com](https://operatem.hello10.com), and are the pages in [`docs/`](docs/index.md):

- [Introduction](docs/index.md): what it is, and how to install it
- Guide: [Submodules](docs/guide/submodules.md), [Workflow](docs/guide/workflow.md), [Configuration](docs/guide/configuration.md)
- Commands: [status](docs/commands/status.md), [sync](docs/commands/sync.md), [commit](docs/commands/commit.md), [push](docs/commands/push.md), [add](docs/commands/add.md), [run](docs/commands/run.md), [install](docs/commands/install.md)

## Develop

```sh
curl -fsSL https://vite.plus | bash   # once per machine; then `vp env on`
vp install          # also installs the pre-commit hook (vp staged)
vp run start status # run the CLI from source
vp check            # format, lint, and type checks
vp run test         # unit tests against throwaway git repos, then the docs check
vp run verify       # check + test
vp run docs         # write each command's usage into its page in docs/commands
vp run site         # the docs site, locally
```

[Vite+](https://viteplus.dev/guide/) lints, formats, builds the CLI to `dist/cli.js` (`vp run build`), which is the package's `bin`, and builds the docs site. In development the CLI runs from source through `tsx`. Node and pnpm are pinned in `devEngines` in `package.json` and managed by the global `vp` CLI ([docs](https://viteplus.dev/guide/env)). Lint, format, and staged settings come from `@hello10/config-vite-plus` in [`hello10/configs`](https://github.com/hello10/configs).

Command logic lives in `src/ops/` as plain async functions that emit result lines. The Ink components in `src/commands/` only render those lines, so the operations are tested without a terminal.

Each command page's usage, between its `usage` markers, is written from the command's definition by `vp run docs`; `vp run test` fails when a page is stale, when a command has no page, and when a page has no command.

The docs site is in `site/`, built with [`@diso.io/doc`](https://diso.io/doc) from the pages in `docs/`. It is published when `main` changes.
