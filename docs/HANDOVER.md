# claude-ready: handover

Where this repository stands, what is next and what waits for the owner. Read this first in a new session, and bring it up to date before the session ends.

Last updated: 22 December 2026, after the consistency audit of the bootstrapping instructions.

## 1. State

| | |
| --- | --- |
| Public address | https://github.com/KeyboardMonkey/claude-ready, branch `main` |
| Plugin | `ready`, version 1.0.0, in the marketplace `claude-ready`. Passes `claude plugin validate` (Claude Code 2.1.354) |
| Checks | Sync check: all 91 generated files match. Project hooks: 12 of 12 tests. Bash installers: 24 of 24 tests (12 for linux, 12 for mac, run on Linux). User-level Bash hooks: 100 of 100 (50 cases, two modes) for linux and for mac |
| Not run | Anything on Windows or macOS itself: the PowerShell installers (changed in the consistency audit and not run on any system since), the PowerShell hooks, the Node hooks on Windows. The skills have not been run end to end from an installed plugin, in a cloud session or by a chat assistant |

## 2. What the last session did

- **22 December 2026. Consistency audit: 36 findings, fixed.** An independent read found 36 places where the kit gave an assistant conflicting or unfollowable instructions while it sets up a project. All 36 were applied, and one open point with them.
  - The global installers keep an existing `settings.json`: the kit's version is written beside it as `settings.claude-ready.json` to be merged, and `--replace-settings` (PowerShell: `-ReplaceSettings`) replaces it with a backup. An existing `CLAUDE.md` keeps its text and gets the kit's text below it once. The dry run says for each file what would happen. `BOOTSTRAP.md`, step 4, tells an assistant to show the dry run, get a yes and do the merge.
  - Every installer refuses an option it does not know and changes nothing. The Bash project installers take `--dry-run` before or after the path. The PowerShell installers bind no argument by position, and the question for the signature is asked when `-Signature` was not passed. A signature given as an empty text is recorded as "no signature".
  - `setup/web/instructions.md` carries the `{{...}}` placeholders for signature and commit identity. No rule states any longer that every project is personal and non-commercial: the rules ask once per project, and the build skill has the question in its intake.
  - The build skill has a new order in its step 5 (skeleton, hook test, first commit, push `main`, first workflow run), a branch for a chat without a shell and one for a cloud session, and fourteen intake questions. Every count of the questions in the kit agrees with that list. Checklists 15.1 and 15.2 read the same in the playbook, the adopt skill and the guide.
  - New test: `setup/tests/installers.test.mjs`, 24 tests for the Bash installers. Not run: the PowerShell installers, anything on Windows or macOS, a cloud session, a chat assistant.
- Added the plugin `plugins/ready` with nine skills (`build`, `doctor`, `adopt`, `resume`, `sprint`, `qa`, `release`, `handover`, `feedback`), three reference pages and the templates for a new repository.
- Added `BOOTSTRAP.md`: what an assistant does when it is pointed at this repository, for local, cloud and chat.
- Added `guide/index.html`: the method as a tabbed page with copy buttons, and `docs/PLAYBOOK.md`: the same as one Markdown file.
- Project files now mirror real paths under `setup/<system>/project/_REPO_/` and are the same on every system: five Node hooks in exec form, six skills, seven documents. The flat project files (18, among them the Bash and PowerShell project hooks) were removed; they remain in the git history.
- The rules no longer carry one person's commit identity and signature. They hold placeholders, and the installers ask for the values (`--name`, `--email`, `--signature`).
- The project template carries `.github/workflows/checks.yml`, which runs the check commands on every push (action versions read from their README on 22 December 2026; the same workflow passed its first run in the first project).
- Added installers for the project files, the cloud page, MCP entries for the stack, and `scripts/sync.mjs`, which writes every copy from its one source.
- This repository now uses its own rules and hooks (`AGENTS.md`, `CLAUDE.md`, `.claude/`).
- The private playbook that had been uploaded to the repository root was removed on the owner's word (22 December 2026). `docs/PLAYBOOK.md` is the one playbook; the removed file remains in the git history.

## 3. Waiting for the owner

| # | What | Where |
| --- | --- | --- |
| 1 | Confirm the plugin name `ready`. The name `claude-ready` is refused by the validator because names beginning with "claude-" are reserved. Renaming means the folder `plugins/ready`, `name` in `plugin.json`, both marketplace files and the command names in the documents | Answer in a session |
| 2 | Choose a licence. The plugin directory refuses a plugin without one, and without a licence nobody is formally allowed to reuse the kit | A `LICENSE` file at the root, or say which licence |
| 3 | Run it once on Windows and once on macOS: `install.ps1 -DryRun`, then install, `/hooks`, one test edit; and the project hooks in a repository | The computers |
| 4 | Install the plugin from GitHub in a fresh Claude Code and run `/ready:doctor` and `/ready:build` on a throwaway project. Note where a beginner would get stuck | A fresh profile or a second account |
| 5 | Save the plugin to your Claude account if you want it in cloud sessions: Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready` | claude.ai |
| 6 | Run the installer again on your own computers with your identity: the rules there now come with placeholders | Each computer |
| 7 | Optional: switch on GitHub Pages for `guide/`, so the guide has a public address | Repository settings |
| 8 | Run the PowerShell installers once on Windows: they were changed and could not be run here. Start with `.\install.ps1 -DryRun` in `setup\windows\global`, once with and once without an existing `settings.json` and `CLAUDE.md` | A Windows computer |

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
- **The two Bash global installers are one text.** `setup/linux/global/install.sh` and `setup/mac/global/install.sh` differ in their header and in the source folder only, and the two project installers are identical. A change goes into both, comes with a case in `setup/tests/installers.test.mjs`, and is mirrored by hand in the PowerShell installer, which has no test.
- **A plugin skill may use only `name` and `description` in its frontmatter** if it is also to work when uploaded to the Claude apps.
- **Cloud sessions do not load plugins named in a repository's settings.** They load the repository's own `.claude/skills`. That is why six skills are copied into every project.
