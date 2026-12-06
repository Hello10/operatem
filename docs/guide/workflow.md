# Workflow

A day's work in a metarepo, one command at a time.

```sh
operatem status
operatem sync
# ... edit files in one or more submodules ...
operatem commit -m "message"
operatem push
```

## See where things are

```sh
operatem status
```

```
repo             branch    dirty ahead behind pointer
metarepo         main      0     0     0
submodules/web   main      2     0     0      ok
submodules/api   detached  0     -     -      ok
submodules/docs  main      0     1     0      checkout 4f2a9c1, metarepo records 9b01e77
```

A row that needs attention is yellow. Here `web` has two changed files,
`api` is on no branch, and `docs` has a commit that is neither pushed nor
recorded by the metarepo. [`status`](../commands/status.md) explains each
column.

## Bring everything current

```sh
operatem sync
```

```
✓ metarepo: updated
✓ submodules/web: skipped-dirty
✓ submodules/api: up-to-date — attached to main
✓ submodules/docs: up-to-date
sync complete
```

`sync` updates the metarepo first and then each submodule on its tracked
branch. It attached `api` to `main`, and left `web` alone because it has
uncommitted changes. [`sync`](../commands/sync.md) lists what it will and will
not do.

## Commit

Edit files in as many submodules as the change needs, then:

```sh
operatem commit -m "lighter link underlines"
```

```
✓ submodules/web: committed — 1c7e2d0
✓ submodules/api: clean
✓ submodules/docs: clean
✓ metarepo: committed — 77a3b1e bump submodules/web: lighter link underlines
commit complete
```

Each changed submodule gets a commit with the message, and the metarepo gets
one commit that records where they now are. See
[`commit`](../commands/commit.md).

## Push

```sh
operatem push
```

```
✓ submodules/web: pushed
✓ submodules/api: up-to-date
✓ submodules/docs: pushed
✓ metarepo: pushed
push complete
```

Submodules go first, then the metarepo. See [`push`](../commands/push.md).

## Reading the output

`sync`, `commit`, `push` and `add` print one line for each repo as they reach
it:

```
✓ <repo>: <state> — <detail>
✗ <repo>: <state> — <detail>
```

A line that starts with `✗` is a repo the command could not finish. The other
repos are still done, and the last line reads `finished with errors` in place
of `complete`.

Each of these commands exits with `0` when every repo was done and `1` when
any was not, so a script can stop on it:

```sh
operatem sync && operatem push
```

`status` only reports. It exits with `0` whatever it finds.
