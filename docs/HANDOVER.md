# claude-ready: handover

Where this repository stands, what is next and what waits for the owner. Read this first in a new session, and bring it up to date before the session ends.

Last updated: 24 December 2026, after the MIT licence was added and the launch checklist became part of the method.

## 1. State

| | |
| --- | --- |
| Public address | https://github.com/KeyboardMonkey/claude-ready, branch `main` |
| Plugin | `vibe-ready`, version 2.0.0, in the marketplace `claude-ready`: ten skills named after roles, seven of them copied into every project. Licence: MIT (`LICENSE` at the root, `license` in `plugin.json` and in both marketplace files). Passes `claude plugin validate` for the plugin and for both marketplace files (Claude Code 2.1.357). The validator's directory checks name one gap: no icon |
| Checks | Sync check: all 98 generated files match. Project hooks: 12 of 12 tests. Bash installers: 24 of 24 tests (12 for linux, 12 for mac, run on Linux). User-level Bash hooks: 100 of 100 (50 cases, two modes) for linux and for mac |
| Not run | Anything on Windows or macOS itself: the PowerShell installers (changed in the consistency audit and not run on any system since), the PowerShell hooks, the Node hooks on Windows. The skills have not been run end to end from an installed plugin, in a cloud session or by a chat assistant: no real session has typed `/vibe-ready:build`. The security architect's pass has not been run against a real project. The launch checklist was applied to one real project by hand, before it was written into the skills; no session has yet run it from the skills |

## 2. What the last session did

- **24 December 2026. MIT licence, and the launch checklist.** Nothing was committed or pushed by the session that made these changes; they wait in the working tree for the session that integrates them.
  - **Licence.** The owner chose MIT on 24 December 2026. `LICENSE` at the root holds the standard text with the owner's name in the copyright line. `plugin.json` and the plugin entry of both marketplace files carry `"license": "MIT"`. Both READMEs have a section "Licence". `AGENTS.md` names the copyright line as a place where the owner's name stands. The validator no longer reports a missing licence. The plugin folder itself carries no copy of the text: the validator accepts the file at the repository root for a plugin in a sub-folder.
  - **The launch checklist.** Eleven points to settle before a product is shown to the public: privacy policy, terms of service, refund policy, cookie policy, cookie consent banner, form consents, only needed data, third-party SDKs, dark patterns, hidden fees, and an eleventh that came out of the first project: say what the product costs and what it tracks, in one line, where people see it. Each point gets a verdict, "applies" with what settles it or "does not apply" with the reason, and nothing is built for a point that does not apply. The source is `plugins/vibe-ready/references/launch-checklist.md` (what each point means, when it applies and when not, what to produce, how to check it).
  - **Where it is wired in.** The `security-architect` skill has a part "The privacy audit" in its section "Release" (points 6 to 8, answered from the code with file references). The `product-manager` skill has a section "What the product says about itself" (who is responsible, free or paid, the line of point 11). The `release-manager` skill has the gate and the table of the eleven points, so that it works in a project without the plugin. The `build` skill lists the reference and asks in questions 6 and 14 who is responsible, how people reach them and whether anything is sold; the count of fourteen questions is unchanged. The project template has an eighth document, `docs/LAUNCH.md`, with the eleven rows to fill; `docs/PROCESS.md` and the project `AGENTS.md` name it. The playbook has section 13.2, a line in checklists 15.1, 15.2 and 15.4, and the file in the tree of section 4. The guide has the block "The launch checklist" in the Deployment tab under "Before a public announcement", and the same lines in its tree, its documents table, its release steps, its intake questions and its three checklists. `README.md` has a row in "What you get". `BOOTSTRAP.md` and the three `setup/<system>/project/README.md` files list the new files. `scripts/sync.mjs` needed no change: it copies the whole project template, so the new document is generated into `setup/<system>/project/_REPO_/docs/` by itself.
  - **Run:** `node scripts/sync.mjs --check` (98 files match), the project hook tests and the Bash installer tests (36 of 36 together), the user-level Bash hook tests for linux, `claude plugin validate` for the plugin and the root marketplace file, the search for em dashes (none). **Not run:** nothing on Windows or macOS; no session has run the checklist from the skills; the guide was not opened in a browser after the change.
- **22 December 2026. The plugin is `vibe-ready`, and its skills are the roles of a software shop.** The owner decided the name, the roles and the credits. The marketplace and the repository keep the name `claude-ready`. The install line is `vibe-ready@claude-ready`, the commands are `/vibe-ready:<skill>`, the version is 2.0.0. Folders were renamed with `git mv`; nothing was deleted.

  | Until 1.0.0 | From 2.0.0 | The role in one line |
  | --- | --- | --- |
  | `build` | `build` | The start command: starts a project from the ground up, or aligns an existing one |
  | `doctor` | `devops-engineer` | Checks tools, connectors, plugins and settings and walks the owner through what is missing |
  | `adopt` | `cto` | Compares an existing project with the operating model and brings it in line |
  | `resume` | `engineering-manager` | Says where the project stands at the start of a session and what is next |
  | `sprint` | `project-manager` | The orchestrator: plans the sprint and runs it through the fixed path, calling the other roles at their step |
  | `feedback` | `product-manager` | Takes feedback in, turns it into stories with acceptance criteria and priorities |
  | `qa` | `qa-analyst` | Runs the QA plan and keeps its record |
  | `release` | `release-manager` | Releases after the owner's yes and verifies the live result |
  | `handover` | `technical-writer` | Rewrites the handover and keeps the documents true |
  | (new) | `security-architect` | Builds security into the specification, the design, the build, QA and the release |

  - **`build` is the one command.** Its description carries the words that should start it (build, start, new project, new app, kick off, bootstrap, scaffold, set up, vibe code, from scratch, bring this project in line, adopt). It checks the prerequisites first (the DevOps engineer's procedure) and gives the owner what only the owner can do one step at a time, waiting for each. In a folder that already holds a project it follows the CTO's procedure: a table of what exists, what is missing, what differs and what is proposed, a yes per file before a file is changed or overwritten, nothing deleted without a yes.
  - **The new role, the security architect,** has one section per step of the sprint path (specification, design, build, QA, release), each with a line "Done when", a severity table and its rules. It is woven into the project manager's path table, the build steps 3, 6 and 7, the QA analyst's plan as area H, the release manager's gate, the technical writer's handover, the templates (`PROCESS.md`, a section 6 "Security" in `spec.md` and in `design.md`, area H in `QA.md`, a row "Security" in `HANDOVER.md`), the playbook (sections 2.1, 8, 10.1, 13.1, 15) and the guide. The QA areas are now A to H everywhere. There are seven project skills, and `scripts/sync.mjs` copies them.
  - **Credits.** `Syed Ishaq B. | ishaqzafar.com` is in `plugin.json` (author with url), in both marketplace files (owner with url; the marketplace reference lists `url` as an optional field of `owner`), in a section "Credits" at the end of `README.md` and of the plugin's `README.md`, as the last line of every `SKILL.md`, of the playbook and of `BOOTSTRAP.md`, and in the footer of the guide. No email address. The files that become a user's own rules carry no credit. `AGENTS.md` states this as the second exception to the rule on personal details.
  - **Judgement calls.** (1) Both marketplace files carry `"renames": { "ready": "vibe-ready" }`, the field the marketplace documentation gives for a renamed plugin (read on 22 December 2026). In a test with an isolated settings folder the old install showed the note "Renamed to vibe-ready", and the entry in `enabledPlugins` was rewritten to the new name; the new files were installed only by `claude plugin install vibe-ready@claude-ready`. (2) "Security" became section 6 of `spec.md` and of `design.md`, so "Owner decisions" and "Backlog" are now 7 and 8, and "Testing" and "Known simplifications" are 7 and 8. (3) The intake keeps its fourteen questions; questions 6, 9 and 10 now ask about personal data, the sign-in method and roles, and what must never happen. (4) Checklist 15.2 got two lines (the seven skills, the security sections) and reads the same in the playbook, the `cto` skill and the guide. (5) The `cto` skill and the plugin's README name the earlier skill names once each, on purpose, so that an older project can be recognised.
  - **Run:** `node scripts/sync.mjs --check` (95 files match), the project hook tests (12 of 12), the Bash installer tests (24 of 24), the user-level Bash hook tests for linux and mac (100 of 100 each), `claude plugin validate` for the plugin and both marketplace files, an install of `vibe-ready@claude-ready` from the local marketplace into an empty settings folder (ten skills under the new names), the searches for the old names and for em dashes (none left except the mapping above). **Not run:** no real session typed `/vibe-ready:build` or any other skill; nothing on Windows or macOS; no cloud session; no chat assistant; the security pass against a real project.
- **22 December 2026. Consistency audit: 36 findings, fixed.** An independent read found 36 places where the kit gave an assistant conflicting or unfollowable instructions while it sets up a project. All 36 were applied, and one open point with them.
  - The global installers keep an existing `settings.json`: the kit's version is written beside it as `settings.claude-ready.json` to be merged, and `--replace-settings` (PowerShell: `-ReplaceSettings`) replaces it with a backup. An existing `CLAUDE.md` keeps its text and gets the kit's text below it once. The dry run says for each file what would happen. `BOOTSTRAP.md`, step 4, tells an assistant to show the dry run, get a yes and do the merge.
  - Every installer refuses an option it does not know and changes nothing. The Bash project installers take `--dry-run` before or after the path. The PowerShell installers bind no argument by position, and the question for the signature is asked when `-Signature` was not passed. A signature given as an empty text is recorded as "no signature".
  - `setup/web/instructions.md` carries the `{{...}}` placeholders for signature and commit identity. No rule states any longer that every project is personal and non-commercial: the rules ask once per project, and the build skill has the question in its intake.
  - The build skill has a new order in its step 5 (skeleton, hook test, first commit, push `main`, first workflow run), a branch for a chat without a shell and one for a cloud session, and fourteen intake questions. Every count of the questions in the kit agrees with that list. Checklists 15.1 and 15.2 read the same in the playbook, the adopt skill and the guide.
  - New test: `setup/tests/installers.test.mjs`, 24 tests for the Bash installers. Not run: the PowerShell installers, anything on Windows or macOS, a cloud session, a chat assistant.
- Added the plugin with nine skills, three reference pages and the templates for a new repository. It was called `ready` then; see the entry above for its names now.
- Added `BOOTSTRAP.md`: what an assistant does when it is pointed at this repository, for local, cloud and chat.
- Added `guide/index.html`: the method as a tabbed page with copy buttons, and `docs/PLAYBOOK.md`: the same as one Markdown file.
- Project files now mirror real paths under `setup/<system>/project/_REPO_/` and are the same on every system: five Node hooks in exec form, six skills (seven since the rename), seven documents (eight since the launch checklist). The flat project files (18, among them the Bash and PowerShell project hooks) were removed; they remain in the git history.
- The rules no longer carry one person's commit identity and signature. They hold placeholders, and the installers ask for the values (`--name`, `--email`, `--signature`).
- The project template carries `.github/workflows/checks.yml`, which runs the check commands on every push (action versions read from their README on 22 December 2026; the same workflow passed its first run in the first project).
- Added installers for the project files, the cloud page, MCP entries for the stack, and `scripts/sync.mjs`, which writes every copy from its one source.
- This repository now uses its own rules and hooks (`AGENTS.md`, `CLAUDE.md`, `.claude/`).
- The private playbook that had been uploaded to the repository root was removed on the owner's word (22 December 2026). `docs/PLAYBOOK.md` is the one playbook; the removed file remains in the git history.

## 3. Waiting for the owner

| # | What | Where |
| --- | --- | --- |
| 1 | People who installed `ready@claude-ready` have to install `vibe-ready@claude-ready` once. This includes your own computers and your Claude account. The `renames` entry in the marketplace moves the entry in the settings; the new files came only with the install in the test. The earlier open item, confirming the plugin name, is settled: the name is `vibe-ready` | `claude plugin install vibe-ready@claude-ready`, or `/plugin install vibe-ready@claude-ready` |
| 2 | The licence is settled: MIT, chosen on 24 December 2026. What is left for you: read `plugins/vibe-ready/references/launch-checklist.md` once and say what to change. It is written from one project and is not legal advice; the wording of when a point applies is a judgement | The file, or `guide/index.html`, Deployment tab |
| 3 | Run it once on Windows and once on macOS: `install.ps1 -DryRun`, then install, `/hooks`, one test edit; and the project hooks in a repository | The computers |
| 4 | Install the plugin from GitHub in a fresh Claude Code and run `/vibe-ready:build` on a throwaway project, once in an empty folder and once in a folder that already holds a project. Note where a beginner would get stuck | A fresh profile or a second account |
| 5 | Save the plugin to your Claude account if you want it in cloud sessions: Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready` | claude.ai |
| 6 | Run the installer again on your own computers with your identity: the rules there now come with placeholders | Each computer |
| 7 | Optional: switch on GitHub Pages for `guide/`, so the guide has a public address | Repository settings |
| 8 | Projects that were set up before the rename carry the six skills under their earlier names. Run `/vibe-ready:build` in each: the CTO shows the difference and proposes the seven role-named skills; removing the old folders needs your yes | Each project |
| 9 | Run the PowerShell installers once on Windows: they were changed and could not be run here. Start with `.\install.ps1 -DryRun` in `setup\windows\global`, once with and once without an existing `settings.json` and `CLAUDE.md` | A Windows computer |

## 4. Next for a session

| What | Why |
| --- | --- |
| A workflow that runs the checks of section 1 on every push | The kit asks every project to do this and does not do it itself yet |
| An end-to-end test of `/vibe-ready:build` in a scratch repository, recorded, in an empty folder and in an existing project | The skills are written from experience but have not been run as a plugin, and the two ways of `build` are new |
| One run of the security architect's pass on a real project with a preview address | The pass is written from the stack's documentation and has not been run |
| An icon for the plugin | The directory warns without one. The name is settled now |
| One run of the launch checklist from the skills, on a project that is about to go public | It was applied by hand once. Whether the three skills lead a fresh session to a filled `docs/LAUNCH.md` has not been seen |

## 5. Things a new session trips over

- **Never edit a copy.** Change the source under `plugins/vibe-ready/` and run `node scripts/sync.mjs`. The check fails otherwise.
- **`gitignore` has no dot inside the plugin**, so that it does not act on the plugin's own folder. The sync script writes it as `.gitignore` under `_REPO_`.
- **The `.gitignore` files under `setup/<system>/project/_REPO_/` are real ignore files** for those folders. A file named `.env.local` placed there would be ignored, which is harmless.
- **The two Bash global installers are one text.** `setup/linux/global/install.sh` and `setup/mac/global/install.sh` differ in their header and in the source folder only, and the two project installers are identical. A change goes into both, comes with a case in `setup/tests/installers.test.mjs`, and is mirrored by hand in the PowerShell installer, which has no test.
- **A plugin skill may use only `name` and `description` in its frontmatter** if it is also to work when uploaded to the Claude apps.
- **Cloud sessions do not load plugins named in a repository's settings.** They load the repository's own `.claude/skills`. That is why seven skills are copied into every project.
- **A number or a list that is repeated.** "Ten skills", "seven project skills", QA areas "A to H", the fourteen intake questions, the eleven points of the launch checklist and the checklists 15.1 and 15.2 stand in the READMEs, the playbook, the guide, `BOOTSTRAP.md` and the skills. A change to one is made in all, then searched for.
- **A plugin is never renamed without an entry in `renames`** of both marketplace files. The entries are history: a later rename adds a line and changes none.
- **Every `SKILL.md` ends with the credit line.** The files that become a user's own rules never carry it.
