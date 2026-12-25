# <Project>: development notes

Setup, commands, branches and releases, and where everything is hosted. Identifiers are names, not secrets; secrets never go into this file.

## 1. Setup

Developed with <runtime and version, package manager and version>.

```bash
<install command>
```

```bash
<dev server command>
```

Settings: copy `.env.example` to `.env.local` and fill in the values from <where the owner keeps them>. What works without `.env.local`, and what does not: <for example everything except sign-in>.

## 2. Commands

| Command | What it does |
| --- | --- |
| `<lint>` | Lint |
| `<test>` | Tests |
| `<typecheck>` | Type check |
| `<build>` | Production build |

All of them pass before a commit. The Git host runs the same commands on every push and every pull request (`.github/workflows/checks.yml`).

### Security checks

The automated security set, area H of `docs/QA.md`. `docs/SECURITY.md` says which control each proves, `docs/SECURITY_TESTS.md` how the dedicated round is done.

| Command | What it proves | Also on every push |
| --- | --- | --- |
| `<command>` | Who may do what in the database: the access matrix on a test database | <yes, no> |
| `<command>` | No secret and no canary in what a browser can download; run after the build | <yes, no> |
| `<dependency audit, for every lockfile>` | No known flaw of severity high or worse in a package that reaches production | yes |
| `<secret scan of the history>` | No secret in any commit | <yes, no> |
| `<header check against the built application>` | The security headers on every kind of answer | <yes, no: it needs a running build> |

To see what changed since the last release in the files a security review reads first:

```bash
git diff <last release>..HEAD --stat -- <migrations, the routing layer, server routes, the admin code, the framework's configuration, the hosting's configuration, the manifest and the lockfile, the workflows, .claude>
```

### Checking what is visible

The browser checks are in <folder>; its README says what each script needs. They run against a production build that was started after the build: a server that is still running from before serves the old files. Whatever the product can show, an address can show again: <the parameters that select one exact case>.

## 3. Folder layout

```
<project>/
├── AGENTS.md, CLAUDE.md    the rules a session follows
├── .claude/                settings, hooks and skills for Claude Code
├── docs/                   handover, process, development notes, QA, speed, security specification and tests, privacy audit, launch checklist
│   ├── spec/               specification, design, build plan
│   └── security/           the list of entry points, the result of the last security test round, the reports of each round
├── scripts/                helpers that are run by hand
└── src/                    the code, with tests beside it
```

## 4. Where it is hosted

| What | Where | Identifier |
| --- | --- | --- |
| Live site | <address> | <alternative addresses under which the hosting serves it> |
| Repository | <Git host> | <owner/name> |
| Hosting | <Provider> | <project id, team id> |
| Database | <Provider, region> | <project reference> |
| Domain | <DNS provider> | <address, record type and target; proxied or not, as seen on <date>> |
| Tracker | <Tool> | <project key, epic> |
| Overview page | <Tool> | <page title, id> |

A row here is written from what was seen, with the date, never from what was intended. A setting nobody looked at says "not read".

### Settings of the hosting project

Names only. The values are at the hosting, and how each secret is replaced is in `docs/SECURITY.md`, section 2.

| Name | Public or secret | Set for | Used by | Without it |
| --- | --- | --- | --- | --- |
| `<NAME>` | <public by design, secret> | <production, preview> | <Which code> | <What does not work> |

## 5. Branches and releases

- `main` is the one long-lived branch: default on the Git host, production on the hosting.
- Work happens on a working branch, one per piece of work. The hosting builds a preview for every push to it.
- A release is a fast-forward of `main` to a commit that passed the checks, the QA plan and the security test round, with the owner's agreement. `docs/SECURITY_TESTS.md` names that commit.
- A change that can lock every user out (an access rule at the edge, a redirect, a policy header) is released in two steps: first it only observes and reports what it would refuse, then it enforces.
- After the release the working branch is removed once the owner has agreed, by the owner if the session cannot.

```bash
git push -u origin <working-branch>
```

```bash
git push origin <working-branch>:main
```

### After a release

Check that the deployment is ready and comes from the released commit. Open the live site. Then run against the live address, and record the result in the round of `docs/QA.md`:

| Command | What it shows |
| --- | --- |
| `<main checks against the live address>` | The main functions work on the live site |
| `<the browser run that lists hosts, cookies and storage>` | What a browser meets is what the privacy notice says (`docs/PRIVACY_AUDIT.md`, section 8) |
| `<the live half of the security test round>` | Headers, the origin lock, what must not be served: ordinary requests only |
| `<the speed measurement against the live address>` | Added to `docs/PERFORMANCE.md`, section 4 |

Then add a row to the table below.

### Rolling back

1. On the hosting, promote the deployment of the release before to production: <the exact clicks or the command>.
2. Say so to the owner at once and open a story.
3. The last release known to be good is the row above the failed one in the table below.

A rollback of the hosting does not roll back the database. For every release that carries a migration, the row below says whether the version before it still runs against the new schema, and how the migration is taken back if not.

### Releases so far

| Version | Commit | Date | What | QA round, security test round | Migration |
| --- | --- | --- | --- | --- | --- |
| <1.0> | <hash> | <date> | <first release> | <round 1, round 1 (full)> | <none, or its name and whether the version before runs with it> |

Tags: <`v1.0` on each row's commit, or "none yet" with the story>.

### Branches on the Git host

| Branch | State | Action |
| --- | --- | --- |
| `main` | Default and production | Keep |
| `<working branch>` | <What is on it that is not on `main`> | <In work, or: the owner deletes it once its work is released> |

No other branch is kept. A branch without a purpose is listed here for the owner to delete.

## 6. What a cloud session cannot do

Push tags, delete branches, change repository settings, set the production branch on the hosting. These go into the handover with the exact clicks. Do not look for a way around.
