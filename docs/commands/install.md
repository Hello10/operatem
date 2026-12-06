# install

Installs the dependencies of every
[workspace](../guide/configuration.md#workspaces).

<!-- usage:start -->

```sh
operatem install [--workspace <name>] [--parallel]
```

| Flag | |
| --- | --- |
| `--workspace` | Install only in specific workspace |
| `--parallel` | Install in parallel |

<!-- usage:end -->

## What it runs

| Workspace | Runs |
| --- | --- |
| Node | `<package manager> install`, with [its own package manager](../guide/configuration.md#the-package-manager-of-a-node-workspace) |
| Python | `uv sync` |
| Rust | `cargo fetch` |

Each workspace installs from its own lockfile, so the projects in a metarepo
can use different package managers and versions.

```sh
operatem install
operatem install --workspace web
operatem install --parallel
```

## Order

Workspaces are installed one after another: those in `submodules` first, then
those in `packages`. A failure does not stop the ones after it. `--parallel`
starts them all at once.

## Output

Each workspace's output is shown under its name once every workspace has
finished, with ✅ or ❌ beside it.

## Exit code

`0` when every install succeeded. `1` when any failed, or when `--workspace`
names no workspace.
