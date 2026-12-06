# status

Shows the state of the metarepo and every submodule in one table.

<!-- usage:start -->

```sh
operatem status [--no-fetch]
```

| Flag | |
| --- | --- |
| `--no-fetch` | Compare with what was last fetched, without fetching |

<!-- usage:end -->

## What it shows

```
repo             branch    dirty ahead behind pointer
metarepo         main      0     0     0
submodules/web   main      2     0     0      ok
submodules/api   detached  0     -     -      ok
submodules/docs  main      0     1     0      checkout 4f2a9c1, metarepo records 9b01e77
```

The metarepo is the first row, then each submodule.

| Column | |
| --- | --- |
| `repo` | `metarepo`, or the submodule's name in `.gitmodules`, which is its path unless it was given another |
| `branch` | The branch checked out, `detached` when it is on none, or `not initialized` for a submodule that has not been checked out yet |
| `dirty` | How many paths have changed, untracked files included. For the metarepo, a submodule that has moved is not counted here; it shows in that submodule's `pointer` |
| `ahead` | Commits the branch has that its upstream does not. `-` when the branch has no upstream |
| `behind` | Commits the upstream has that the branch does not |
| `pointer` | `ok` when the [checkout and the pointer](../guide/submodules.md#the-checkout-and-the-pointer) are the same commit; otherwise both commits |

## Rows that need attention

A row is yellow when any of these is true:

- The submodule is not initialized.
- It is detached.
- It has changed paths.
- Its branch has no upstream.
- It is ahead of or behind its upstream.
- Its pointer differs from its checkout.

When no row is yellow, the table ends with "everything is attached, clean, and
in sync".

## Fetching

`status` fetches each repo first, so `ahead` and `behind` are measured against
origin as it is now. `--no-fetch` skips that and compares with what was last
fetched, which is faster and works offline.

## Exit code

`0`, whatever the table shows. `1` only when the state could not be read.
