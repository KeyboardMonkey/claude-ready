# AGENTS.md

How to work on this repository. It is a public kit that other people point their assistant at, so every change is read by strangers and by their agents.

## Read first

1. `docs/HANDOVER.md`: where the repository stands, what is next, what waits for the owner.
2. `README.md`: what the kit is and how its parts fit together.
3. `BOOTSTRAP.md`: what an assistant does when it is pointed here. Keep it true whenever the layout or the plugin changes.

## Where things come from

One source, many copies. The sources are under `plugins/ready/`:

| Source | Written to |
| --- | --- |
| `templates/global/AGENTS.md` | the six user-level `AGENTS.md` files under `setup/<system>/global/` |
| `templates/parts/AGENTS.project-head.md` plus the rules above | `templates/project/AGENTS.md` |
| `skills/{resume,sprint,qa,release,handover,feedback}/SKILL.md` | `templates/project/.claude/skills/` |
| `templates/project/` | `setup/<system>/project/_REPO_/` for linux, mac and windows |
| `references/playbook.md` | `docs/PLAYBOOK.md` |
| `templates/project/.claude/hooks/` | `.claude/hooks/` of this repository |

Never edit a copy. Change the source, then run `node scripts/sync.mjs`. The user-level `CLAUDE.md`, `settings.json` and hook scripts under `setup/<system>/global/` are not generated; a change to one is made in all three systems.

## Before calling something done

```bash
node scripts/sync.mjs --check
```

```bash
node --test setup/tests/project-hooks.test.mjs
```

```bash
setup/tests/hooks.test.sh setup/linux/global/home/_USER_/.claude/hooks
```

```bash
node --test setup/tests/installers.test.mjs
```

```bash
claude plugin validate ./plugins/ready && claude plugin validate .
```

A change to a hook comes with a test case. A change to a Bash installer comes with a case in `setup/tests/installers.test.mjs`, which runs the installers against temporary home folders and repositories. A change to one Bash installer is made in the Linux and the macOS file alike, and mirrored in the PowerShell installer. Say plainly what was not run: nothing here has been run on Windows or macOS itself, and the PowerShell installers have no test.

## Rules of this repository

- **No personal details.** No name, email address, domain, project name, account id or tracker key of any person or private project, in any file. Identity in the rules is a placeholder: `{{GIT_NAME}}`, `{{GIT_EMAIL}}`, `{{SIGNATURE}}`, `{{SIGNATURE_B64}}`. The one exception is the owner's signature, which appears where the owner put it and nowhere else.
- **Facts are verified and dated.** An install command, an address or a menu path is read from the vendor's current documentation before it is written here, with the page and the date. `plugins/ready/references/stack.md` is where they live; other files point to it.
- **The folder layout mirrors real paths.** `_USER_` stands for a user folder, `_REPO_` for a repository. A file sits in this repository where it sits on disk.
- **No em dashes**, anywhere. No reference to an AI tool as author or contributor in commits or files.
- **Plain language.** Full sentences, the thing named by its name. A beginner reads this.
- **Ask the owner before deleting anything**, and before a change to `main` that the owner has not asked for. `main` is what the public sees.
- Commit with a GitHub noreply address. Small commits, each passing the checks above.
