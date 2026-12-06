# sync

Brings the metarepo and every submodule up to date with origin.

<!-- usage:start -->

```sh
operatem sync [--no-bump]
```

| Flag | |
| --- | --- |
| `--no-bump` | Leave pointers that have fallen behind uncommitted |

<!-- usage:end -->

## What it does

1. **Updates the metarepo.** It fetches and fast-forwards. Local commits that
   stop a fast-forward are rebased onto origin.
2. **Updates each submodule**, on its
   [tracked branch](../guide/submodules.md#the-tracked-branch):
   - A submodule that is not initialized is checked out.
   - A [detached](../guide/submodules.md#detached-checkouts) submodule is
     attached to its tracked branch, when its checkout is on that branch's
     history.
   - The branch is fast-forwarded.
3. **Commits pointers that have fallen behind.** For each submodule whose
   checkout is exactly the tip of its branch on origin, and whose pointer is
   some other commit, the metarepo records the new commit. They go in one
   commit, `bump <names>: sync to origin`, which holds nothing else.
   `--no-bump` skips this step.

Each submodule goes through the same checks, and ends in one of the states
[reported](#what-it-reports):

```dgrm
flowchart TD
  Start([a submodule]) --> Init{initialized?}
  Init -->|no| Checkout[check it out] --> Detached
  Init -->|yes| Detached{detached?}
  Detached -->|no| Dirty
  Detached -->|yes| History{on its branch's history?}
  History -->|yes| Attach[attach it to the branch] --> Dirty
  History -->|no| StillDetached([detached])
  Dirty{uncommitted changes?} -->|yes| Skipped([skipped-dirty])
  Dirty -->|no| Forward{can fast-forward?}
  Forward -->|yes| Updated([updated, up-to-date or initialized])
  Forward -->|no| Diverged([diverged])
```

## What it will not do

- **Touch uncommitted changes.** A repo with changed paths is skipped and
  reported as `skipped-dirty`.
- **Rebase a submodule.** Local commits in a submodule are left as they are.
  When they stop a fast-forward the submodule is reported as `diverged`.
- **Move submodules under a stale metarepo.** When the metarepo is behind
  origin and has uncommitted changes, or its rebase conflicts, `sync` stops
  there and changes nothing. A rebase that conflicts is aborted, which puts
  the metarepo back exactly as it was.
- **Bump a pointer to a commit that is not on origin.** Only a checkout at
  origin's tip is recorded, so the metarepo never points at a commit nobody
  else can fetch.

## What it reports

| State | Meaning | Exit |
| --- | --- | --- |
| `updated` | Fast-forwarded to origin | |
| `rebased` | The metarepo's local commits were replayed onto origin | |
| `up-to-date` | Nothing to do | |
| `initialized` | The submodule was checked out for the first time | |
| `bumped` | The metarepo committed pointers that had fallen behind | |
| `skipped-dirty` | Has uncommitted changes, so it was left alone | `1` only for a metarepo that is also behind origin |
| `diverged` | A submodule's local commits and origin's cannot be fast-forwarded. Rebase or merge it by hand | `1` |
| `conflict` | The metarepo's local commits conflict with origin. Rebase by hand | `1` |
| `detached` | The submodule could not be attached: origin has no such branch, or the checkout is not on its history. Check out a branch by hand | `1` |
| `error` | A git command failed; the detail is git's message | `1` |

A line ending in `attached to <branch>` is a submodule that was detached and is
now on its branch.

## Exit code

`0` when every repo is current or was skipped as dirty. `1` when any line has
a `1` above.
