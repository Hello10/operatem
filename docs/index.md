# Introduction

operatem is a command line tool for a metarepo: a git repo whose `submodules/` directory
holds other repos as git submodules, each one a project of its own.

```dgrm
filetree
my-metarepo/
  .gitmodules            # which repos are submodules, and the branch each follows
  operatem.json          # optional: where operatem looks
  package.json
  submodules/
    web/                 # a repo of its own
    api/                 # a repo of its own
    docs/                # a repo of its own
  packages/              # projects that are part of the metarepo itself
```

Git can hold repos inside a repo, but it leaves the day's work across them to
you. operatem adds the commands that are missing:

| | |
| --- | --- |
| [`status`](commands/status.md) | See the state of every repo at once |
| [`sync`](commands/sync.md) | Bring every repo current |
| [`commit`](commands/commit.md) | Commit across the repos that changed |
| [`push`](commands/push.md) | Push them in the right order |
| [`add`](commands/add.md) | Add a repo as a submodule |
| [`run`](commands/run.md) | Run a script in every project |
| [`install`](commands/install.md) | Install every project's dependencies |

## Install

Add operatem to the metarepo as a dependency:

```sh
pnpm add -D operatem
```

Then run it from the metarepo's root, which is the directory it works on:

```sh
pnpm operatem status
```

These pages write a command as `operatem status`. With pnpm that is
`pnpm operatem status`, and with npm `npx operatem status`.

It needs Node 20 or later, and git.

## A day's work

```sh
operatem status                  # where am I?
operatem sync                    # bring everything current
# ... edit files in one or more submodules ...
operatem commit -m "message"     # commit each changed submodule, then the metarepo
operatem push                    # push the submodules, then the metarepo
```

[Submodules](guide/submodules.md) explains the two things these commands keep
in step, and [Workflow](guide/workflow.md) goes through the day in full.
