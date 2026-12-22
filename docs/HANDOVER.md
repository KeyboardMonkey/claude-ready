# claude-ready: handover

Where this repository stands, what is next and what waits for the owner. Read this first in a new session, and bring it up to date before the session ends.

Last updated: 22 December 2026, the session that turned the kit into a reusable method.

## 1. State

| | |
| --- | --- |
| Public address | https://github.com/KeyboardMonkey/claude-ready, branch `main` |
| Plugin | `ready`, version 1.0.0, in the marketplace `claude-ready`. Passes `claude plugin validate` (Claude Code 2.1.354) |
| Checks | Sync check: all generated files match. Project hooks: 12 of 12 tests. User-level Bash hooks: 100 of 100 (50 cases, two modes) for linux and for mac |
| Not run | Anything on Windows or macOS itself: the PowerShell installers, the PowerShell hooks after this change, the Node hooks on Windows. The skills have not been run end to end from an installed plugin |

## 2. What the last session did

- Added the plugin `plugins/ready` with nine skills (`build`, `doctor`, `adopt`, `resume`, `sprint`, `qa`, `release`, `handover`, `feedback`), three reference pages and the templates for a new repository.
- Added `BOOTSTRAP.md`: what an assistant does when it is pointed at this repository, for local, cloud and chat.
- Added `guide/index.html`: the method as a tabbed page with copy buttons, and `docs/PLAYBOOK.md`: the same as one Markdown file.
- Project files now mirror real paths under `setup/<system>/project/_REPO_/` and are the same on every system: five Node hooks in exec form, six skills, seven documents. The flat project files (18, among them the Bash and PowerShell project hooks) were removed; they remain in the git history.
- The rules no longer carry one person's commit identity and signature. They hold placeholders, and the installers ask for the values (`--name`, `--email`, `--signature`).
- The project template carries `.github/workflows/checks.yml`, which runs the check commands on every push (action versions read from their README on 22 December 2026; the same workflow passed its first run in the first project).
- Added installers for the project files, the cloud page, MCP entries for the stack, and `scripts/sync.mjs`, which writes every copy from its one source.
- This repository now uses its own rules and hooks (`AGENTS.md`, `CLAUDE.md`, `.claude/`).

## 3. Waiting for the owner

| # | What | Where |
| --- | --- | --- |
| 0 | Decide about `PLAYBOOK.md` at the repository root. You uploaded it on 22 December 2026; it is the private version and names the first project, a tracker project and a wiki space (8 mentions). `docs/PLAYBOOK.md` is the same method without those names and is the one the README and the plugin point to. Removing the root file from the tree needs your yes; it would remain in the git history | Answer in a session, or delete it on github.com |
| 1 | Confirm the plugin name `ready`. The name `claude-ready` is refused by the validator because names beginning with "claude-" are reserved. Renaming means the folder `plugins/ready`, `name` in `plugin.json`, both marketplace files and the command names in the documents | Answer in a session |
| 2 | Choose a licence. The plugin directory refuses a plugin without one, and without a licence nobody is formally allowed to reuse the kit | A `LICENSE` file at the root, or say which licence |
| 3 | Run it once on Windows and once on macOS: `install.ps1 -DryRun`, then install, `/hooks`, one test edit; and the project hooks in a repository | The computers |
| 4 | Install the plugin from GitHub in a fresh Claude Code and run `/ready:doctor` and `/ready:build` on a throwaway project. Note where a beginner would get stuck | A fresh profile or a second account |
| 5 | Save the plugin to your Claude account if you want it in cloud sessions: Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready` | claude.ai |
| 6 | Run the installer again on your own computers with your identity: the rules there now come with placeholders | Each computer |
| 7 | Optional: switch on GitHub Pages for `guide/`, so the guide has a public address | Repository settings |

## 4. Next for a session

| What | Why |
| --- | --- |
| A workflow that runs the checks of section 1 on every push | The kit asks every project to do this and does not do it itself yet |
| An end-to-end test of `/ready:build` in a scratch repository, recorded | The skills are written from experience but have not been run as a plugin |
| Icons for the plugin, once the name is confirmed | The directory warns without one |

## 5. Things a new session trips over

- **Never edit a copy.** Change the source under `plugins/ready/` and run `node scripts/sync.mjs`. The check fails otherwise.
- **`gitignore` has no dot inside the plugin**, so that it does not act on the plugin's own folder. The sync script writes it as `.gitignore` under `_REPO_`.
- **The `.gitignore` files under `setup/<system>/project/_REPO_/` are real ignore files** for those folders. A file named `.env.local` placed there would be ignored, which is harmless.
- **A plugin skill may use only `name` and `description` in its frontmatter** if it is also to work when uploaded to the Claude apps.
- **Cloud sessions do not load plugins named in a repository's settings.** They load the repository's own `.claude/skills`. That is why six skills are copied into every project.
