# push

Pushes every submodule that is ahead of origin, then the metarepo.

<!-- usage:start -->

```sh
operatem push
```

<!-- usage:end -->

## What it does

1. **Pushes each submodule** whose branch has commits its upstream does not.
   It fetches first, so the comparison is with origin as it is now.
2. **Pushes the metarepo**, the same way.

The order is what keeps the metarepo from pointing at a commit nobody else can
fetch; see [the order of a push](../guide/submodules.md#the-order-of-a-push).

`push` never forces. A repo that is behind origin is not pushed.

## What it reports

| State | Meaning | Exit |
| --- | --- | --- |
| `pushed` | Its commits are now on origin | |
| `up-to-date` | It had nothing to push | |
| `diverged` | It is ahead of origin and also behind it. Run [`sync`](sync.md) first | `1` |
| `detached` | It is on no branch. Run `sync` to attach it | `1` |
| `no-upstream` | Its branch has no upstream to push to | `1` |
| `error` | A git command failed; the detail is git's message | `1` |

A submodule with uncommitted changes is still pushed, and its line says
`has uncommitted changes (not pushed)`: the commits went, the changes on disk
did not.

A submodule that is not initialized is passed over.

## Exit code

`0` when every repo was pushed or had nothing to push, `1` otherwise. The
metarepo is still pushed when a submodule failed, unless git refuses it.
