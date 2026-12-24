# <Project>: development notes

Setup, commands, branches and releases, and where everything is hosted. Identifiers are names, not secrets; secrets never go into this file.

## 1. Setup

```bash
<install command>
```

```bash
<dev server command>
```

Settings: copy `.env.example` to `.env.local` and fill in the values from <where the owner keeps them>.

## 2. Commands

| Command | What it does |
| --- | --- |
| `<lint>` | Lint |
| `<test>` | Tests |
| `<typecheck>` | Type check |
| `<build>` | Production build |

## 3. Folder layout

```
<project>/
├── AGENTS.md, CLAUDE.md    the rules a session follows
├── .claude/                settings, hooks and skills for Claude Code
├── docs/                   handover, process, development notes, QA, security specification and tests; spec/ holds specification, design, build plan
├── scripts/                helpers that are run by hand
└── src/                    the code, with tests beside it
```

## 4. Where it is hosted

| What | Where | Identifier |
| --- | --- | --- |
| Repository | <Git host> | <owner/name> |
| Hosting | <Provider> | <project id, team id> |
| Database | <Provider, region> | <project reference> |
| Domain | <DNS provider> | <address, record type and target> |
| Tracker | <Tool> | <project key, epic> |
| Overview page | <Tool> | <page title, id> |

## 5. Branches and releases

- `main` is the one long-lived branch: default on the Git host, production on the hosting.
- Work happens on a working branch, one per piece of work. The hosting builds a preview for every push to it.
- A release is a fast-forward of `main` to a commit that passed the checks, the QA plan and the security test round, with the owner's agreement. `docs/SECURITY_TESTS.md` names that commit. Afterwards: check that the deployment is ready and comes from that commit, open the live site, run the main checks and the live half of the security test round against it, add a row below.
- Rolling back is promoting an earlier deployment on the hosting.
- After the release the working branch is removed once the owner has agreed, by the owner if the session cannot.

| Version | Commit | Date | What |
| --- | --- | --- | --- |
| <1.0> | <hash> | <date> | <first release> |

## 6. What a cloud session cannot do

Push tags, delete branches, change repository settings, set the production branch on the hosting. These go into the handover with the exact clicks. Do not look for a way around.
