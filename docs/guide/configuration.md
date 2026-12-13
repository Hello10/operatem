# Configuration

operatem needs no configuration. An `operatem.json` at the metarepo's root
changes where it looks.

```json
{
	"submodules": "submodules",
	"packages": "packages"
}
```

| Key | Default | |
| --- | --- | --- |
| `submodules` | `submodules` | The directory [`add`](../commands/add.md) puts a new submodule in, and where `run` and `install` look for projects |
| `packages` | `packages` | A second directory `run` and `install` look in: projects that are part of the metarepo itself, not submodules |

Both keys are optional. A file that is missing, or is not valid JSON, is the
same as no file.

`status`, `sync`, `commit` and `push` do not read these directories. They work
on the submodules git knows about, wherever they are.

## Workspaces

[`run`](../commands/run.md) and [`install`](../commands/install.md) work on
**workspaces**. A workspace is a directory directly inside `submodules` or
`packages` that holds one of these files, looked for in this order:

| File | Kind |
| --- | --- |
| `package.json` | Node |
| `pyproject.toml` | Python |
| `Cargo.toml` | Rust |

A directory with none of them is not a workspace and is skipped. A workspace's
name is its directory's name, which is what `--workspace` takes.

## The package manager of a Node workspace

Each Node workspace is run with its own package manager, found in this order:

1. The `packageManager` field of its `package.json`, when it names `npm`,
   `pnpm`, `yarn` or `bun`.
2. Its lockfile: `pnpm-lock.yaml`, `yarn.lock`, then `bun.lock` or
   `bun.lockb`.
3. Otherwise `npm`.
