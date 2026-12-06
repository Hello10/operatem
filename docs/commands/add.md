# add

Adds a repo to the metarepo as a submodule.

<!-- usage:start -->

```sh
operatem add --url <url> [--name <name>]
```

| Flag | |
| --- | --- |
| `--url` | Git repository URL |
| `--name` | Submodule name (defaults to repo name) |

<!-- usage:end -->

## What it does

1. **Checks the metarepo is current.** When it is behind origin,
   [`sync`](sync.md) is run first, so the new submodule is not added on top of
   old history.
2. **Adds the submodule** at `<submodules>/<name>`, with
   `git submodule add`. The directory is `submodules` unless
   [`operatem.json`](../guide/configuration.md) says otherwise.

The name is `--name`, or else the repo's name from the URL:
`git@github.com:acme/web.git` and `https://github.com/acme/web` both
give `web`.

`add` does not commit. The new submodule and the change to `.gitmodules` are
staged in the metarepo; [`commit`](commit.md) records them.

```sh
operatem add --url git@github.com:acme/web.git
operatem commit -m "add web"
```

## What it reports

| State | Meaning | Exit |
| --- | --- | --- |
| `added` | The submodule is in place; the detail is its path | |
| `refused` | The metarepo is behind origin and could not be brought current: it has uncommitted changes, or the sync failed. Nothing was added | `1` |
| `error` | `git submodule add` failed; the detail is git's message | `1` |

When `sync` runs first, its lines come before these.
