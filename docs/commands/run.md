# run

Runs a script in every [workspace](../guide/configuration.md#workspaces) that
has it.

<!-- usage:start -->

```sh
operatem run <script> [--workspace <name>] [--parallel]
```

| Flag | |
| --- | --- |
| `--workspace` | Run only in specific workspace |
| `--parallel` | Run in parallel |

<!-- usage:end -->

## What it runs

| Workspace | Has the script when | Runs |
| --- | --- | --- |
| Node | `scripts` in its `package.json` names it | `<package manager> run <script>`, with [its own package manager](../guide/configuration.md#the-package-manager-of-a-node-workspace) |
| Python | It is `build`, `test`, `dev` or `install` | `uv run <script>`; for `install`, `uv sync` |
| Rust | It is `build`, `test`, `check`, `clippy` or `run` | `cargo <script>` |

A workspace without the script is passed over.

```sh
operatem run build
operatem run test --workspace web
operatem run build --parallel
```

## Order

Workspaces are run one after another: those in `submodules` first, then those
in `packages`. A failure does not stop the ones after it. `--parallel` starts
them all at once.

## Output

Each workspace's output is shown under its name once every workspace has
finished, with ✅ or ❌ beside it.

## Exit code

`0` when the script succeeded everywhere it ran. `1` when it failed anywhere,
when no workspace has the script, or when `--workspace` names no workspace.
