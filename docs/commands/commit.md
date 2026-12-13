# commit

Commits every changed submodule with one message, then commits the metarepo so
it records where they now are.

<!-- usage:start -->

```sh
operatem commit -m <message> [--workspace <name>]
```

| Flag | |
| --- | --- |
| `-m`, `--message` | The commit message |
| `--workspace` | Only commit this submodule |

<!-- usage:end -->

## What it does

1. **Commits each changed submodule.** Everything that
   [`status`](status.md) counts as dirty is staged, untracked files included,
   and committed with the message.
2. **Commits the metarepo.** Everything changed in the metarepo is staged and
   committed: the pointers of the submodules that moved, and any of the
   metarepo's own files. When a submodule was committed in step 1, the message
   is `bump <names>: <message>`. When none was, it is the message as given.

A commit takes all of a repo's changes, so it cannot leave part of them
behind. To keep a file out, list it in `.gitignore`.

## One submodule

`--workspace <name>` commits only that submodule in step 1. It takes the
submodule's name, its path, or the last part of its path.

The metarepo is still committed in step 2, with everything changed in it. That
includes the pointer of any other submodule whose checkout has moved.

## What it reports

| State | Meaning | Exit |
| --- | --- | --- |
| `committed` | A commit was made; the detail is its short hash | |
| `clean` | Nothing had changed | |
| `detached` | The submodule has changes but is on no branch, so nothing was committed. Run [`sync`](sync.md) to attach it | `1` |
| `error` | A git command failed; the detail is git's message | `1` |

## Exit code

`0` when every repo was committed or clean, `1` otherwise. The metarepo is
committed even when a submodule failed.
