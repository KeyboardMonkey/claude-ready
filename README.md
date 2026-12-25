# claude-ready

A working method for building software with Claude Code, packaged so that a first-time builder can start with the right structure and anyone can continue a project from a new computer. It holds the rules, settings, hooks, document skeletons and skills, for Linux, macOS, Windows, cloud sessions and chat, plus a plugin, `vibe-ready`, that sets all of it up. The skills are named after the roles of a software shop, from the project manager who runs the sprint to the security architect who writes the security specification and leads a dedicated security test round before every release.

The stack it sets up and checks: GitHub, Vercel, Cloudflare, Supabase and Atlassian (Jira and Confluence).

## Start

Pick the line that fits.

**I use Claude Code** (terminal, desktop app or IDE). Install the plugin and type the one command, `/vibe-ready:build`. It works in an empty folder and in a project that already exists:

```
/plugin marketplace add KeyboardMonkey/claude-ready
```

```
/plugin install vibe-ready@claude-ready
```

```
/vibe-ready:build
```

**I use Claude Code on the web** (cloud sessions). Create an empty repository for the project first. Add the marketplace to your account (claude.ai, Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready`), start a new session on that repository and type `/vibe-ready:build`.

**I use the Claude apps as a chat, or another assistant, or I do not want a plugin.** Say this to it:

```
Read https://github.com/KeyboardMonkey/claude-ready/blob/main/BOOTSTRAP.md and follow it.
I want to set up a new project: <one sentence on what it is and for whom>.
```

The assistant then reads the method as text. In the Claude apps you can also upload the skills from `plugins/vibe-ready/skills/` one by one, where the app offers that.

**I want to read first.** Open [`guide/index.html`](./guide/index.html) in a browser: the whole method in tabs, with every command and prompt ready to copy. The same content as one Markdown file is [`docs/PLAYBOOK.md`](./docs/PLAYBOOK.md).

## The roles

The plugin's skills are the roles of a software shop. `build` is the command to start with; it calls the others.

| Skill | The role in one line |
| --- | --- |
| `build` | The start command. Starts a project from the ground up, or aligns an existing one. |
| `devops-engineer` | Checks tools, connectors, plugins and settings and walks the owner through what is missing. |
| `cto` | Compares an existing project with the operating model and brings it in line. |
| `engineering-manager` | Says where the project stands at the start of a session and what is next. |
| `project-manager` | The orchestrator: plans the sprint in the tracker and runs it through the fixed path, calling the other roles at their step. |
| `product-manager` | Takes feedback in and turns it into stories with acceptance criteria and priorities. |
| `security-architect` | Owns the security specification, builds security into every step, and leads the dedicated security test round before a release. |
| `qa-analyst` | Runs the QA plan and keeps its record. |
| `release-manager` | Releases after the owner's yes and verifies the live result. |
| `technical-writer` | Rewrites the handover and keeps the documents true. |

With the plugin a role is typed as `/vibe-ready:<skill>`. The last seven are copied into every project, where they are typed without the prefix.

## The document templates

Every document a project needs comes as a template that is ready to use. Each holds the method in full, and `<...>` marks what your project fills in. The sources are in [`plugins/vibe-ready/templates/project/docs/`](./plugins/vibe-ready/templates/project/docs/), and each lands at the same path in the new repository.

| Template | What it is for | Written at which step of the path |
| --- | --- | --- |
| [`docs/HANDOVER.md`](./plugins/vibe-ready/templates/project/docs/HANDOVER.md) | Where the project stands, what is next, what waits for the owner. Read first in every session. | 9, Hand over: rewritten at the end of every session |
| [`docs/PROCESS.md`](./plugins/vibe-ready/templates/project/docs/PROCESS.md) | How the work is done: principles, the documents, the nine steps, feedback, hooks. | At the start; changed when the way of working changes |
| [`docs/spec/spec.md`](./plugins/vibe-ready/templates/project/docs/spec/spec.md) | The specification: numbered requirements in groups, owner decisions marked with their date, constraints, security. | 2, Specify |
| [`docs/spec/design.md`](./plugins/vibe-ready/templates/project/docs/spec/design.md) | The design: interface and speed rules, architecture, decisions, security, testing, known simplifications. | 3, Design |
| [`docs/spec/build-plan.md`](./plugins/vibe-ready/templates/project/docs/spec/build-plan.md) | The milestones, the smallest releasable version first. | 4, Build plan |
| [`docs/DEVELOPMENT.md`](./plugins/vibe-ready/templates/project/docs/DEVELOPMENT.md) | Setup, commands, security checks, identifiers of hosting and database, branches, the releases table, rolling back. | 5, Build, for commands and identifiers; 8, Release, for the releases table |
| [`docs/QA.md`](./plugins/vibe-ready/templates/project/docs/QA.md) | The QA plan with areas A to H, the rules that came out of findings, and the record of every round with what was checked and what was not. | 6, Check |
| [`docs/PERFORMANCE.md`](./plugins/vibe-ready/templates/project/docs/PERFORMANCE.md) | Speed: how loading time is measured (profiles, first and second visit, what is recorded), the budgets, before and after, root causes, what was done, what was not verified. | 6, Check, when a change touches what pages load; 8, Release, for the live measurement |
| [`docs/SECURITY.md`](./plugins/vibe-ready/templates/project/docs/SECURITY.md) | The security specification: threat model, every baseline control with its status, the extended controls with the owner's decisions, accepted risks. | 2 and 3, before code is written |
| [`docs/security/entry-points.json`](./plugins/vibe-ready/templates/project/docs/security/entry-points.json) | Every way into the server side, with its audience and the place of its check, for a test to read. | 3, Design, and in the commit that adds an entry point |
| [`docs/SECURITY_TESTS.md`](./plugins/vibe-ready/templates/project/docs/SECURITY_TESTS.md) | The dedicated security test round, ready to run: rules of engagement, the roles, the phases, a test plan with an id per test, severity, the form of a finding, the gate, and the block to copy for a round. | 7, Security test |
| [`docs/security/last-round.json`](./plugins/vibe-ready/templates/project/docs/security/last-round.json) | What the last security test round ended with, in a form a program can read. | 7, Security test, at the end of the round |
| [`docs/PRIVACY_AUDIT.md`](./plugins/vibe-ready/templates/project/docs/PRIVACY_AUDIT.md) | Every place the product stores or sends something: where, what, why, how long, and the sentence of the privacy notice it has to match. | In the commit that stores or sends something new; 8, Release, for the check against the running site |
| [`docs/LAUNCH.md`](./plugins/vibe-ready/templates/project/docs/LAUNCH.md) | The launch checklist: eleven points, each with its verdict. | 8, Release, before the first public one |

The same folder holds the rest of what a repository gets: `AGENTS.md` and `CLAUDE.md`, `.claude/` with settings, five hooks and the seven role skills, `.github/workflows/checks.yml`, `.env.example` and `.gitignore`.

**How a new project gets them.** Three ways, and each delivers all of them:

- **With the plugin:** `/vibe-ready:build`. Its step 5 copies everything from `templates/project/` into the new repository and fills in what the intake answered.
- **Without the plugin:** the project installer, from a clone of this repository. It copies every file and never overwrites one that exists. On Windows it is `setup\windows\project\install.ps1 -Repo <path>`.

```bash
setup/linux/project/install.sh --dry-run /path/to/your/repo
```

```bash
setup/linux/project/install.sh /path/to/your/repo
```

- **In a project that already exists:** `/vibe-ready:cto` compares the repository with this list and proposes each missing document. It changes a file only after you agreed to it.

The role skills name each template by the path above, so a session finds the right one at its step. Inside a project, `docs/PROCESS.md`, section 2, is the same list.

## What you get

| | |
| --- | --- |
| **One command** | `/vibe-ready:build` checks the prerequisites first and walks you through what is missing, one step at a time. In an empty folder it then starts the project from the ground up. In a folder that already holds a project it compares the project with the operating model, shows you the differences as a table and changes a file only after you agreed to it. |
| **A preflight** | The DevOps engineer, `/vibe-ready:devops-engineer`, checks Git, Node, GitHub access, the connectors for Vercel, Supabase, Cloudflare and Atlassian, plugins, skills and settings, and says how to set up what is missing. |
| **A structured start** | In a new project `/vibe-ready:build` asks the intake questions as multiple choice, creates the overview page, the epic and the first stories, the repository with `main` first, a wireframe before any code, hosting, database and domain. |
| **A repository that explains itself** | `AGENTS.md` and `CLAUDE.md` at the root, settings and five hooks under `.claude/`, and documents under `docs/` that say where the project stands, how it is built, how it is checked and how it is released. Each document comes as a template that holds its method: see "The document templates" above. |
| **A fixed path for every change** | Plan, specification, design, build plan, build with tests, QA, security test, release, handover. Seven roles carry it inside every project: `/engineering-manager`, `/project-manager`, `/product-manager`, `/security-architect`, `/qa-analyst`, `/release-manager`, `/technical-writer`. |
| **A launch checklist** | Before the first public release eleven points get a verdict each: privacy policy, terms, refunds, cookies, consent banner, forms, data, third parties, dark patterns, fees, and one line on what the product costs and what it tracks. A point either applies, with the document that settles it, or does not apply, with the reason. Nothing is built for a point that does not apply. |
| **Security that is specified, built and tested** | A security baseline of controls that can each be checked: the essential ones for every product, and extended ones that cost money or need a product from outside and are decided with the owner. The security architect writes the project's security specification before code is written and reviews each feature against it. Before every release a dedicated security test round runs, by testers who did not write the code, with a confirmer who tries to refute each finding before it is fixed. A release with an open finding of severity critical or high, without a round, or with a record for another commit is refused. |
| **Guards that do not rely on memory** | A push to the production branch asks first, and says so when no security test round covers the commit. AI attribution in commits is blocked. Uncommitted or unpushed work is reported at the end of a turn. |
| **An existing project brought in line** | The CTO, `/vibe-ready:cto`, audits a repository against the checklist and changes nothing before you agree. `/vibe-ready:build` calls it by itself when the folder already holds a project. |

## Layout

Folders under `setup/` mirror the real paths on disk. `_USER_` stands for your user folder, `_REPO_` for a repository.

```
claude-ready/
  LICENSE                   the MIT licence
  BOOTSTRAP.md              instructions for an assistant that was pointed at this repository
  guide/index.html          the method as a tabbed page with copy buttons
  docs/PLAYBOOK.md          the method as one Markdown file
  plugins/
    vibe-ready/             the plugin: ten skills, references, templates
      templates/project/    what a new repository gets, the document templates among them
    _template/              start of a new plugin
  setup/
    linux/
      global/home/_USER_/     = /home/<you>: .claude/CLAUDE.md, AGENTS.md, settings.json, hooks/; .codex/AGENTS.md
      global/install.sh
      project/_REPO_/         = <repo>: AGENTS.md, CLAUDE.md, .claude/, docs/ with the document templates, .env.example, .gitignore
      project/install.sh
    mac/                    the same for /Users/<you>
    windows/                the same for C:\Users\<you>, with PowerShell hooks and installers
    web/                    the rules as text for a chat assistant's instruction field
    cloud/                  what a cloud session needs and cannot do
    tests/                  tests for the hooks
  skills/                   single skills to copy
  mcps/                     MCP server entries for the stack
  scripts/sync.mjs          writes every mirrored copy from its one source
```

## How the files fit together

| Scope | Claude Code reads | Other agents read |
| --- | --- | --- |
| User (local sessions) | `~/.claude/CLAUDE.md`, which imports `~/.claude/AGENTS.md`; `~/.claude/settings.json` | Codex: `~/.codex/AGENTS.md` |
| Project (local and cloud) | `<repo>/CLAUDE.md`, which imports `<repo>/AGENTS.md`; `<repo>/.claude/settings.json`, hooks and skills | `<repo>/AGENTS.md` |
| Chat apps | The instructions field of the account | The same field of that assistant |

Instructions in the chat override the files. The project file wins over the user file on project matters.

Cloud sessions read only what is committed in the repository. They do not read user-level files, and they do not load plugins named in a repository's settings. That is why the project carries its own rules, hooks and skills.

## Enforcement

User-level hooks (Bash on Linux and macOS, PowerShell on Windows):

| Hook | Event | What it does |
| --- | --- | --- |
| `block-em-dash` | PreToolUse | Blocks an em dash in written files, shell commands and GitHub calls |
| `block-attribution` | PreToolUse | Blocks AI attribution in git and gh commands, and commits whose address is not a GitHub noreply address |
| `build-workflow-reminder` | UserPromptSubmit | When a prompt starts an app or automation, adds a reminder of the build workflow |

Project hooks (Node, the same files on every system):

| Hook | Event | What it does |
| --- | --- | --- |
| `session-start.mjs` | SessionStart | Installs dependencies in a cloud session when the lockfile changed; prints where the project stands |
| `guard-push.mjs` | PreToolUse | A push to a production branch asks the owner first, and says when `docs/SECURITY_TESTS.md` holds no security test round for the commit |
| `block-attribution.mjs` | PreToolUse | Blocks AI attribution in commits, pull requests, issues and releases |
| `check-text.mjs` | PostToolUse | Reports a house-style violation in the file that was just written |
| `stop-check.mjs` | Stop | Says once when work is uncommitted or unpushed |

The em dash rule is the house style of this kit. To change it, change the list at the top of the project's `check-text.mjs`, and on a computer with the user-level files also remove `block-em-dash` from `~/.claude/settings.json` (or set `CLAUDE_ALLOW_EM_DASH=1`). The user-level hook blocks before the write; the project hook reports after it.

## Your identity, not someone else's

The rules contain placeholders for the commit identity and the signature: `{{GIT_NAME}}`, `{{GIT_EMAIL}}`, `{{SIGNATURE}}`, `{{SIGNATURE_B64}}`. The global installers and `/vibe-ready:build` ask for your values and fill them in. The credit at the end of this page and of each skill names who made the kit; it is not your identity and does not go into your commits or your files. The project installers copy the files as they are. A placeholder that is left tells the agent to ask you. A signature given as an empty text records that you want none.

## Keeping the copies in sync

Every file under `setup/<system>/project/_REPO_/`, the six user-level `AGENTS.md` copies and `docs/PLAYBOOK.md` are written from one source in `plugins/vibe-ready/`. Change the source, then:

```bash
node scripts/sync.mjs
```

```bash
node scripts/sync.mjs --check
```

## Testing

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
claude plugin validate ./plugins/vibe-ready
```

- Project hooks: 16 tests, run with Node 22 on Linux. All pass. One of them reads the template of `docs/SECURITY_TESTS.md` as it ships and holds that the push guard finds no round in it until its block is filled in.
- User-level Bash hooks: 50 cases, each run with jq and with python3 only. All pass.
- Bash installers: 26 tests, 13 for the Linux files and 13 for the macOS files, run against temporary home folders and repositories on Linux. All pass. They cover the dry run, a fresh install, an existing `settings.json` and `CLAUDE.md`, unknown options, and that a project install delivers every document template.
- User-level PowerShell hooks: the same 50 cases passed under PowerShell 7 on Linux at an earlier date. They, `install.ps1` and the project hooks have not been run on Windows itself; run the dry run first and check `/hooks` after installing.
- PowerShell installers: changed on 22 December 2026 and not run since, on any system. They have no test.
- The project hooks' exec form was proven to fire in a live Claude Code session on Linux.
- The plugin `vibe-ready`, version 2.2.0, passes `claude plugin validate` and installs from a local marketplace with its ten skills, six reference pages and the project template. The copy step of `/vibe-ready:build` was carried out by hand from the installed plugin into an empty repository on 25 December 2026 and delivered all fourteen files under `docs/`. No session has typed `/vibe-ready:build` itself yet, and no session has run the security test round from the skills.

## Licence

MIT. The text is in [`LICENSE`](./LICENSE). You may use, copy, change and pass on the kit, also commercially, as long as the copyright notice and the licence text stay with it.

## Credits

Method and kit by Syed Ishaq B. | ishaqzafar.com
