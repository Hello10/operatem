# Submodules

What operatem keeps in step, and the state git leaves a submodule in.

## The checkout and the pointer

Every submodule has two commits worth knowing about.

| | |
| --- | --- |
| The **checkout** | The commit that is on disk in `submodules/<name>` |
| The **pointer** | The commit the metarepo's own history records for that submodule |

```dgrm
gitgraph
  commit id: "a1b2c3d"
  commit id: "9b01e77" tag: "pointer"
  commit id: "4f2a9c1" tag: "checkout"
```

This is the history of one submodule. Its newest commit, `4f2a9c1`, is on
disk, and the metarepo still records the one before it.

Committing inside a submodule moves its checkout. The pointer moves only when
the metarepo is committed. Between the two, the metarepo says the submodule is
at one commit while the files on disk are at another.

[`status`](../commands/status.md) shows where the two differ.
[`commit`](../commands/commit.md) moves both in one step, and
[`sync`](../commands/sync.md) moves a pointer that has fallen behind.

## Detached checkouts

After a clone, or after `git submodule update`, git leaves each submodule in
**detached HEAD**: it checks out the pointer's commit, not a branch. Nothing
can be pulled or pushed from that state, and a commit made there belongs to no
branch.

`sync` attaches a detached submodule to its tracked branch when the checkout
is on that branch's history: at the branch's tip on origin, behind it, or ahead
of it. When the checkout is somewhere else, `sync` leaves it as it is and says
so, and nothing is lost.

## The tracked branch

The branch a submodule follows is its `branch` in `.gitmodules`:

```
[submodule "submodules/web"]
	path = submodules/web
	url = git@github.com:acme/web.git
	branch = main
```

With no `branch` set, it is the default branch of the submodule's origin.

## The order of a push

A metarepo must never point at a commit that its submodule's origin does not
have, or nobody else can check it out. So submodules are pushed first and the
metarepo last. As a second guard, the metarepo is pushed with git's
`--recurse-submodules=on-demand`: git pushes any submodule commit the metarepo
points at that is still missing, and refuses the metarepo's push when it
cannot. [`push`](../commands/push.md) does both.
