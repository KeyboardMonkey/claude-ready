# The playbook

How a project is started, structured, built, checked, shipped and handed over when the work is done with Claude Code or another coding agent. One file, written to be read by the agent at the start of a new project, or to bring an existing project into the same shape.

It was written from a real project, a learning app built over several weeks in cloud sessions, and holds what worked there, including the mistakes. Where it gives a file, a command or a setting, that is the default; a project may differ when it says why in its own `AGENTS.md`.

## 0. How to use this file

**With the plugin.** `/vibe-ready:build` is the one command to start with. In an empty folder it starts a new project along this file. In a folder that already holds a project it hands over to `/vibe-ready:cto`, which compares the project with section 15.2 and changes a file only after the owner agreed to it. The skills are named after the roles of a software shop (section 2.1); `engineering-manager`, `project-manager`, `product-manager`, `security-architect`, `qa-analyst`, `release-manager` and `technical-writer` carry sections 7 to 13.

**Without the plugin.** Say this to the agent:

```
Read https://github.com/KeyboardMonkey/claude-ready/blob/main/BOOTSTRAP.md and follow it.
I want to set up a new project "<name>": <one sentence on what it is and for whom>.
```

**During a project.** The project's own `AGENTS.md` and `docs/PROCESS.md` are the working rules. This file is where they came from. A project does not carry a copy of it.

Words used: the **owner** is the person the project belongs to. A **session** is one run of the agent, in the cloud or on a computer. A **sprint** is one coherent piece of work that ends with a release.

## 1. Principles

1. **The repository is the memory.** A session's conversation is gone when the session ends. What a later session needs is written into the repository or the tracker, in the same piece of work that made it true.
2. **Local and GitHub hold the same thing.** Commit and push when a step is finished and before a session ends. A cloud session's copy disappears; an unpushed commit does not exist for anyone else.
3. **Anyone with the owner's Claude account can continue from a new computer.** Nothing that is needed lives on one machine only.
4. **The tracker says what is open, the repository says what is true.** Jira describes work to do and when it is done. The documents in the repository describe the product as it is.
5. **A release is the owner's decision.** Everything up to the release is prepared without asking. The push that changes the live site is agreed first, every time.
6. **Say what was checked and what was not.** A passing script proves what it tests and nothing else. Every report names the gaps.
7. **Nothing is deleted without asking.** Files, branches, tags, database rows, deployments, pages.
8. **A rule that a program can check becomes a hook or a test.** Rules that depend on someone remembering them get broken.

## 2. Who does what

| | The owner | A Claude session |
|---|---|---|
| Decisions | Makes them. Each is recorded as "Owner decision" in the specification and in the decision log. | Prepares them: options, a recommendation, the consequences. Asks each question as a choice between named options. |
| Building | Reviews what matters to them. | Plans, builds, tests, documents, commits, pushes to the working branch. |
| Releasing | Agrees to each release. | Prepares it, asks, pushes, checks the deployment and the live site. |
| Deleting | Agrees to each deletion, or does it. | Asks first. Reports at once if something was removed or overwritten by mistake. |
| What only the owner can reach | Repository settings, default branch, tags and branch deletion on GitHub; production branch on the hosting; devices; mailboxes; legal texts. | Writes the exact clicks into the handover and the story. Does not look for a way around. |
| What only a person can judge | Speed on a real device, a real screen reader, professional sign-off of content. | Says so in the QA record and opens a story for it. |

### 2.1 The roles of the shop

A session takes one role at a time. Each role is a skill of the plugin; the seven marked "project" are also copied into every repository, so they work in cloud sessions.

| Role | Skill | What the role does | In the project |
|---|---|---|---|
| The start command | `build` | Starts a project from the ground up, or aligns an existing one. Checks the prerequisites first. | |
| DevOps engineer | `devops-engineer` | Checks tools, connectors, plugins and settings and walks the owner through what is missing. | |
| CTO | `cto` | Compares an existing project with the operating model and brings it in line, file by file, after the owner agreed. | |
| Engineering manager | `engineering-manager` | Says where the project stands at the start of a session and what is next (7.1). | project |
| Project manager | `project-manager` | The orchestrator: plans the sprint in the tracker and runs it through the fixed path, calling the other roles at their step (8). | project |
| Product manager | `product-manager` | Takes feedback in and turns it into stories with acceptance criteria and priorities (8). | project |
| Security architect | `security-architect` | Owns the security specification, builds security into the specification, the design, the build, QA and the release (13.1), leads the dedicated security test round before go-live (13.3), and does the privacy audit of the launch checklist (13.2). | project |
| QA analyst | `qa-analyst` | Runs the QA plan and keeps its record (10). | project |
| Release manager | `release-manager` | Releases after the owner's yes and verifies the live result (11). Holds the security gate before every release (13.3) and the launch checklist as a gate before the first public release (13.2). | project |
| Technical writer | `technical-writer` | Rewrites the handover and keeps the documents true (7.4). | project |

With the plugin a role is typed as `/vibe-ready:<skill>`. Inside a project it is typed without the prefix, for example `/project-manager`.

## 3. Starting a project

This section says why. The steps an assistant follows, in order, are in the `build` skill (`plugins/vibe-ready/skills/build/SKILL.md` of the claude-ready repository).

### Step 1: clarify, before anything is created

Ask the owner, each question as a choice between named options. The full list is in the `build` skill, step 3: fourteen questions and three more on look and feel, guardrails and tools. Never fewer than ten. The six below are the ones that decide the setup:

1. What is it, for whom, and what is the one thing it must do well?
2. What is out of scope?
3. Which data does it store, and whose? (Decides region, access rules and legal pages.)
4. Private or public repository? (Default: private.)
5. Where does it run, and under which address? (Default: Vercel for a web app, Supabase for data in the region the data must stay in, a subdomain of the owner's domain through a CNAME at Cloudflare.)
6. The short name: used for the repository, the Jira label `app-<name>`, the story prefix and the Confluence page.

### Step 2: the idea page in Confluence

One page per project, in the space the owner uses for project ideas. It is the overview for a reader outside the repository.

| Part | Content |
|---|---|
| Page properties | Status, For, Priority, Type, Effort, Data, Jira epic, Repository, Live address |
| Summary panel | Two or three sentences on what it is |
| Problem and audience | Why it exists, who uses it, on what |
| What is built | One list per released version |
| Out of scope | What it will not do |
| Data and security | What is stored where, who can read it, what is public by design |
| Stack and dependencies | One table |
| Where it stands | Date, live version, what was checked, what was not checked, how to roll back |
| Jira | Table of the stories in working order, with "Ready for an agent?", "Needs spec" or "You" |
| Build | The kickoff prompt for a new session, in a code block |
| Decision log | One decided item per line, with the date |

When the project goes live, add it to the owner's list of live apps, if they keep one.

### Step 3: the epic and the first stories in Jira

One Jira project for all apps. One epic per app. Stories under it:

- Summary: `<PREFIX> <n> · <Title>`, numbered in the order they were found.
- Labels: `app-<name>`, one of `area-app`, `area-setup`, `area-deploy`, and `agent-ready` or `needs-spec` where it applies.
- Description in Markdown: why, what, and a list headed **Done when**. A story without that list is not ready.
- `needs-spec` means the owner has to decide or describe something first. `agent-ready` means a session can start at once.

### Step 4: the repository

1. Create it on GitHub, private unless decided otherwise.
2. **Make the first commit on `main` and push `main` first.** On an empty repository the first branch that arrives became the default in practice, and the hosting takes the default as production when no `main` exists. The first project started on a session branch and needed a manual repair of both settings later.
3. Set the commit identity for the project (section 9).
4. Add the skeleton of section 4 in that first commit: `CLAUDE.md`, `.claude/settings.json`, the hooks, the documents with their headings, `.gitignore`, `.env.example`.

### Step 5: hosting and data

1. Connect the hosting project to the repository after `main` exists. Check that the production branch is `main`.
2. Create the database project in the region the data must stay in. Switch on row level security before the first table holds data, with a policy per role.
3. Put the settings into the hosting project's environment variables and their names into `.env.example`. No secret goes into the repository.
4. Point the domain. Record every identifier (project ids, references, addresses) in `docs/DEVELOPMENT.md`. Identifiers are names; they are not secrets.

### Step 6: the first sprint

Write the specification and the design for the smallest version worth releasing, then follow section 8.

## 4. What a repository contains

```
<project>/
├── AGENTS.md               the project's specifics and the working rules, for every coding agent
├── CLAUDE.md               imports AGENTS.md and adds what is specific to Claude Code
├── README.md               what it is and how to run it, for a person
├── .env.example            names of the settings, without values
├── .gitignore              includes .env*, the output folder of the browser checks, .claude/settings.local.json
├── .claude/
│   ├── settings.json       permissions, hooks, attribution switched off (shared, committed)
│   ├── hooks/              the checks that run by themselves
│   └── skills/             the seven roles of the method, so they work in cloud sessions too
├── docs/
│   ├── HANDOVER.md         where it stands, what is next, what waits for the owner; read first
│   ├── PROCESS.md          how the work is done in this project
│   ├── spec/
│   │   ├── spec.md         what it must do, for whom, what is out of scope; numbered requirements
│   │   ├── design.md       how it is built and why; testing table; known simplifications
│   │   ├── build-plan.md   milestones, the smallest releasable version first
│   │   ├── diagrams/       journey flowchart, dataflow and architecture
│   │   └── wireframe/      the clickable wireframe, later the prototype
│   ├── DEVELOPMENT.md      setup, commands, branches and releases, hosting identifiers, releases table
│   ├── QA.md               what a release has to pass; the record of every round
│   ├── PERFORMANCE.md      how loading time is measured, the budgets, before and after, root causes
│   ├── SECURITY.md         the security specification: threat model, controls with their status, the owner's decisions
│   ├── SECURITY_TESTS.md   the dedicated security test round: rules, roles, test plan, gate and the record of every round
│   ├── security/
│   │   ├── entry-points.json   every way into the server side, with its audience and its check
│   │   ├── last-round.json     the result of the last security test round, for a program to read
│   │   └── round-<n>/          the reports of a round as they were handed in
│   ├── PRIVACY_AUDIT.md    every place the product stores or sends something, and the statement each has to match
│   ├── LAUNCH.md           the launch checklist: eleven points, each with its verdict
│   └── <content records>   for apps with content: its sources, its reviews, its bank (section 10.4)
├── scripts/                helpers that are run by hand; each folder with a README
│   ├── visual/             browser checks: screenshots and flows
│   └── qa/                 release checks
├── src/                    the code, with tests beside it
└── <database migrations>
```

Not in the repository, on purpose: `.env.local`, personal Claude settings (`.claude/settings.local.json`), screenshots, conversation history, access to hosting, database and tracker (those are connectors of the owner's Claude account).

### The documents, and when each is written

Every file under `docs/` comes as a template that is ready to use: it holds the method, and `<...>` marks what the project fills in. They are in `templates/project/docs/` of the plugin. `build` copies them in its step 5, and the project installer of the repository (`setup/<system>/project/install.sh`) does the same without the plugin.

| Document | What it is for | Written at which step | Kept by |
|---|---|---|---|
| `docs/HANDOVER.md` | Where the project stands, what is next, what waits for the owner. | 9, Hand over: rewritten at the end of every session. | Technical writer |
| `docs/PROCESS.md` | How the work is done here: principles, the documents, the path, the hooks. | At the start; changed when the way of working changes. | Project manager |
| `docs/spec/spec.md` | What the product must do: numbered requirements, owner decisions marked with their date. | 2, Specify. | Project manager, security architect for section 6 |
| `docs/spec/design.md` | How it is built and why: interface and speed rules, architecture, decisions, testing. | 3, Design. | Project manager, security architect for section 6 |
| `docs/spec/build-plan.md` | The milestones, the smallest releasable version first. | 4, Build plan. | Project manager |
| `docs/DEVELOPMENT.md` | Setup, commands, security checks, identifiers, branches, the releases table, rolling back. | 5, Build, for commands and identifiers; 8, Release, for the releases table. | Whoever changes a command; release manager |
| `docs/QA.md` | The QA plan, areas A to H, the rules that came out of findings, and the record of every round with what was not run. | 6, Check. | QA analyst |
| `docs/PERFORMANCE.md` | How loading time is measured, the budgets a release keeps, before and after, root causes, what was not verified. | 6, Check, when a change touches what pages load; 8, Release, for the live measurement. | QA analyst |
| `docs/SECURITY.md` | The security specification: threat model, every control with its status, the owner's decisions. | 2 and 3, before code is written; kept true with every change. | Security architect |
| `docs/security/entry-points.json` | Every way into the server side, with its audience and the place of its check, for a test to read. | 3, Design, and in the commit that adds an entry point. | Security architect |
| `docs/SECURITY_TESTS.md` | The dedicated security test round: rules of engagement, roles, a test plan with an id per test, the form of a finding, the gate, and the record of every round. | 7, Security test. | Security architect leads, the confirmer writes the record |
| `docs/security/last-round.json` | What the last round ended with, in a form a program can read. | 7, Security test, at the end of the round. | The confirmer |
| `docs/PRIVACY_AUDIT.md` | Every place the product stores or sends something: where, what, why, how long, and the sentence of the privacy notice it has to match. | In the commit that stores or sends something new; before the first public release; after every release for the check against the running site. | Security architect |
| `docs/LAUNCH.md` | The launch checklist: eleven points, each with its verdict. | 8, Release, before the first public one. | Release manager |

### Where CLAUDE.md and AGENTS.md live

Both at the root of the repository.

- Claude Code accepts a project's instructions as `./CLAUDE.md` or as `./.claude/CLAUDE.md` and prefers neither. The root is chosen here because the file is then the first thing a person sees, because it is where every other tool and reader expects project instructions, and because `.claude/` then holds only machine configuration.
- `AGENTS.md` is the shared convention of coding agents and belongs at the root by that convention. Some tools write into it themselves (Next.js does). Claude Code reads it natively only when no `CLAUDE.md` exists, so `CLAUDE.md` imports it with a line `@AGENTS.md`. That works in every version. The rules therefore live in `AGENTS.md`, where every agent reads them.
- Keep one copy of each. Do not also add `.claude/CLAUDE.md`.
- When `CLAUDE.md` grows past what is read comfortably, move topic rules into `.claude/rules/*.md`. Personal notes for one computer go into `CLAUDE.local.md`, which stays out of git.

Source: Claude Code documentation, page on memory and project instructions, https://code.claude.com/docs/en/memory, read on 6 December 2026. The AGENTS.md convention: https://agents.md.

## 5. What AGENTS.md and CLAUDE.md say

Short, because they are read into every session. `AGENTS.md` holds the project section and the working rules; `CLAUDE.md` imports it and adds the hooks table and the Claude-specific rules. The project section, in this order:

1. **Read first**: `docs/HANDOVER.md`, then `docs/DEVELOPMENT.md`; one line on what each other document is for.
2. **Overview**: what it is, where the open work and the overview page are.
3. **Working agreement**: the six points of section 7.3.
4. **Setup commands**: install and start.
5. **Before calling something done**: the check commands, and what applies to visible changes and before a release.
6. **Branches and releases**: ask before releasing, ask before deleting.
7. **Code style**.
8. **Security considerations**.
9. **Where things are**: a table of paths.
10. **Do not touch**.

The working rules follow below the project section; the commit identity with its exact command is in their section 6. The hooks table and the list of skills are in `CLAUDE.md`, with the sentence "Do not work around a hook. If one is wrong, fix the hook and say so."

Everything longer than a rule and its one-line reason belongs in `docs/PROCESS.md`.

## 6. Settings and hooks

`.claude/settings.json` holds three things:

- **Attribution off**: `"attribution": { "commit": "", "pr": "", "sessionUrl": false }`.
- **Permissions**: an allow list of the commands a session runs all the time and that change nothing outside the folder (install, lint, test, typecheck, build, the check scripts, `git status`, `git diff`, `git log`).
- **Hooks**: registered by event.

The five hooks every project gets. They are Node scripts registered in exec form (`"command": "node", "args": [...]`), so the same files run on Windows, macOS, Linux and in cloud sessions:

| Hook | Event | What it does |
|---|---|---|
| `session-start.mjs` | SessionStart | In a cloud session installs the dependencies, and only when the lockfile changed since the last install. Everywhere: prints branch, last commit and open changes, and points to the handover. |
| `guard-push.mjs` | PreToolUse on Bash | A push to the production branch answers "ask", so the owner decides. A dated approval in `.claude/release-approval.json` lifts this until it expires, for an unattended night the owner agreed to. When `docs/SECURITY_TESTS.md` holds no security test round for the commit that is pushed, the question says so, and the approval does not lift it. |
| `block-attribution.mjs` | PreToolUse on Bash | Denies a commit, pull request, issue or release command that names an AI tool as author or contributor. |
| `check-text.mjs` | PostToolUse on Write and Edit | Reports a house-style violation in the file that was just written, with line numbers. By default: an em dash. |
| `stop-check.mjs` | Stop | Says once when work is uncommitted or unpushed at the end of a turn. |

How a hook is made:

1. Write it as a small script that reads the event as JSON on standard input and prints its answer as JSON. Start it with a comment that says what it is for.
2. **Test it before registering it**, by piping a sample event into it:
   `echo '{"tool_input":{"command":"git push origin HEAD:main"}}' | node .claude/hooks/guard-push.mjs`
3. Register it in `.claude/settings.json` and check that the file is still valid JSON.
4. Prove once that it fires in a running session.
5. List it in the hooks tables of `CLAUDE.md` and `docs/PROCESS.md`, in the same commit.

A hook is never registered and bypassed in one step. When a guard would stop the very action that is about to happen, the right move is to ask the owner.

## 7. The handshakes

A handshake is the fixed exchange at a point where work changes hands. There are four.

### 7.1 Start of a session

The engineering manager's handshake (`engineering-manager`).

1. The session-start hook prints branch, last commit and open changes.
2. Read `CLAUDE.md`, then `docs/HANDOVER.md`.
3. Compare with reality: is the working tree clean, does the local branch match GitHub, is the live version the one the handover names?
4. Check that the connectors the work needs are there (tracker, hosting, database). If one is missing, say so before starting.
5. Read the story that is to be worked on and its "Done when" list.
6. Tell the owner in a few lines: where the project stands, what will be done, how it will be checked. Then start.

### 7.2 Blockers and questions

- **A blocker** (access denied, a tool fails, a rule forbids the next step, the path is unclear): stop, state it, give two or three options with a recommendation, wait. No silent change of plan, no workaround.
- **A question**: one decision per question, as a choice between named options with the consequences of each, the recommended one first. Several questions may share one dialog; a wall of open questions in the chat may not.
- **A refusal by the permission system** counts as a blocker. Finish what does not depend on it, then ask.
- **In an unattended run** (the owner said beforehand that they are away, or the run was started without a person): take the safest reversible option, write the blocker at the top of the handover, and go on with work that does not depend on it. Silence alone does not make a run unattended.

### 7.3 The working agreement during a session

1. Local and GitHub stay the same.
2. Jira and Confluence stay current: found work becomes a story, a story is updated when it starts, changes or ends.
3. The project can be picked up from a new computer at any time.
4. Every sprint follows the same path (section 8), and the documents, rules and hooks are kept up to date as part of the work. A change is finished when they describe it.
5. The handover is rewritten at the end of every session that changed something.
6. Rules and hooks evolve together.

### 7.4 End of a session

The technical writer's handshake (`technical-writer`).

1. The checks pass.
2. Everything is committed and pushed. Working branch always; `main` only with the owner's agreement.
3. Stories are updated; finished ones are closed with what was done and how it was verified.
4. The Confluence page has the new status if something was released or decided.
5. `docs/HANDOVER.md` is rewritten: state, what the session did, what waits for the owner in order of use, what is next, what a new session trips over.
6. The report to the owner (section 14).

### The test for all of it

On a computer that has never seen the project: install Claude Code, sign in with the owner's account, open the repository. The session reads `CLAUDE.md`, the hook prints the state, the handover says what is next, the connectors give access to tracker, hosting and database. If a step needs something that is in none of these, the documentation has a defect, and it is fixed there.

## 8. A sprint

The project manager (`project-manager`) runs the sprint and calls the other roles at their step. The column "Security" says what the security architect adds at each step (13.1).

| Step | What happens | Security | Written down in |
|---|---|---|---|
| 1. Plan | Pick stories from the epic. Each has a "Done when" list. | Open findings are stories with a severity; critical and high ones come first. A story that touches identity, data, admin functions, a new outside service or a new entry point gets the label `security`. The security test round of the release is a story of its own. | Jira |
| 2. Specify | Add or change the numbered requirement. Mark the owner's decisions. | Threat model, data classification, sign-in and roles, what must never happen. The controls that apply are chosen, and the extended ones are put to the owner. | `docs/spec/spec.md`, `docs/SECURITY.md` |
| 3. Design | Say how it will be built and what it touches, before building. A paragraph is enough for a small change; none is skipped. | Trust boundaries, secrets, row level security, least privilege, third parties, headers, rate limits. Each control names where it is built. | `docs/spec/design.md`, `docs/SECURITY.md` |
| 4. Build plan | Steps that can each be checked, and how each is checked. | A test for each control, each policy and each entry point is in the plan. | The story, `docs/spec/build-plan.md` |
| 5. Build | Small commits on the working branch. Tests are written with the change. | Input validated at the boundary, parameterised queries, no secret in client code, dependency audit. A change with the label `security` is read as a full diff by a reader with fresh context. | Git |
| 6. Check | The QA analyst runs the QA plan, in full for a release. Findings are fixed or become stories. | The automated security set, area H. | `docs/QA.md`; `docs/PERFORMANCE.md` when the change touches what pages load |
| 7. Security test | The security architect leads the dedicated security test round on the commit that passed QA. The testers did not write the code, a confirmer tries to refute each finding before it is fixed, and someone else fixes. | A full round before the first go-live and when the change touches sign-in, data, admin functions, a new entry point, headers, the proxy or a new outside service. A short round otherwise. | `docs/SECURITY_TESTS.md`, `docs/security/last-round.json` |
| 8. Release | The release manager, with the owner's agreement: bring `main` forward, check the deployment, check the live site. | The gate: a round recorded for the commit that is released, no open finding of severity critical or high, no control without a result. | `docs/DEVELOPMENT.md`, releases table |
| 9. Hand over | The technical writer: handover, stories, Confluence page. | Findings and what was not tested are in the handover. | `docs/HANDOVER.md`, Jira, Confluence |

**Done means:** the checks pass; what is visible was looked at; the security test round is recorded for the commit that was released, and its gate passed; the specification, the design and the security specification describe the product as it now is; the work is committed and pushed; story, handover and Confluence page are current; the report says what was checked and what was not.

### Showing before building, and taking feedback

Two habits that shaped the first project more than any tool:

- **Evolutionary prototyping.** The owner sees something before it is built: a journey flowchart, an architecture diagram, a clickable low-fidelity wireframe. After the first release and before advanced features, a high-fidelity prototype. Each release is itself the prototype of the next: the first project went from a flat drawing (1.0) to a 3D scene (1.1) to a corrected and explained version (1.2), each step decided by what the owner saw in the one before. Both renderers stayed live side by side with a chooser, so a step forward never took away what worked.
- **Feedback intake** (the product manager, `product-manager`). A report is recorded as given, with the screenshot and the address; reproduced; classified with the owner as defect, change or idea; turned into a story with "Done when" and a priority; and for a defect fixed with a test that fails without the fix. One report is one sighting: the owner's two screenshots of the first project led to a full QA round that found 14 more things.


## 9. Rules for the code and the text

- **Commit identity.** Every commit is made as the owner's GitHub user with the address GitHub issues for it, set on the command itself so that no machine setting matters:
  `git -c user.name=<user> -c user.email=<id>+<user>@users.noreply.github.com commit`
- **No reference to an AI tool** as author or contributor: no trailers, no "generated with" lines, in commits, code, comments or pull requests.
- **No em dashes**, anywhere.
- **Foreign legal or technical terms** are glossed on first use, original first: Impressum (legal notice).
- **The owner's signature**, if they use one, appears once per project, in the main file of what is delivered: a plain comment near the top and the base64 form behind the marker `sig:` further down. Not in other files, not in Markdown.
- **Small commits**, each passing the checks, each with a message that says what changed and why. One subject per commit.
- **Tests come with the change.** A bug gets a test that fails without the fix.
- **Read the current documentation** of a framework before writing against it. Versions move faster than memory; where a project has a note like `AGENTS.md` pointing to the guides of the installed version, follow it.
- **Reproducible by address.** Whatever the app can show, a link can show again: a topic and a seed, an id, a query parameter that forces a mode. Bug reports and checks then name the exact case.
- **Plain language** in documents and interface texts: full sentences, the thing named by its name, no filler.
- **A block that is a link reacts as a whole.** When a whole card or row is a link or a button, pointing at it and reaching it with the keyboard change the background of the entire block, and an underline alone is not enough. Pressing shows a pressed state. No hover effect stays stuck after a tap on a touch screen. The text keeps its contrast in every state, and reduced motion is respected.
- **No secret in the repository**, in a hook, in a story or on a page. Names and ids are fine.
- **The owner's name, address and project details** do not go to outside services unless the owner asked for exactly that.

## 10. Quality assurance

`docs/QA.md` has two parts: the standing plan, and the record of every round.

### 10.1 The plan

| Area | Question | How |
|---|---|---|
| A. Logic | Does the core decide every case correctly? | Unit tests with textbook cases, plus properties checked over many generated cases. |
| B. Content | Is every text and every answer the app gives right, complete and clear? | Property tests; an independent read of a printed sample; a written record of the content that shows every change (10.4). |
| C. Functions | Does everything a user can do work? | Click-through flows in a browser, one per function. |
| D. Picture and motion | Does what should move, move, the first time and every time after? | Screenshots before and during, compared. |
| E. Pages | Does every page load without errors in three window sizes, by day and by night? Anything sticking out sideways, failing to load, too small for a finger, too low in contrast? | A page sweep with measurements taken in the page. |
| F. Keyboard | Can it be used without a mouse, is the focus visible? | Part of the flows. |
| G. Build | Lint, types, production build. | The check commands. |
| H. Security | Can a stranger, or a signed-in user, read or change what is not theirs? Does a secret leave the server? | The automated security set of the security architect (13.1): database advisor, a test per policy, refused requests, headers, secret scan, dependency audit. |
| Speed, when a change touches what pages load | Does a page load more than its budget? Is the new build slower than the one that is live? | Bytes and counts against the budgets. Times only as a pair of two builds measured alternately in the same minutes (10.6). |
| Statements, after every release | Is what the product says about itself what a browser meets on the live address? | A browser run that lists every host, cookie and storage key and compares them with the privacy notice (13.2). |

Limits: tap targets at least 24 by 24 CSS pixels, text contrast at least 4.5:1, or 3:1 for large text (WCAG 2.2, criteria 2.5.8 and 1.4.3). A block that is a link reacts as a whole (section 9): areas E and F check hover, keyboard focus and the pressed state on every card or row that is a link or a button.

When: G and the tests on every commit; everything, A to H, on every release; a fresh content read whenever the logic or a text template changes; H also after every change to sign-in, access rules or secrets.

Area H is the automated set. The dedicated security test round is a step of its own after the QA round (13.3).

### 10.2 What the checks cannot tell

Every plan has this table: what is not covered, why, who can check it, and the story that tracks it. Typical rows: speed and heat on a real device, other browsers, screen reader output, anything that needs the owner's mailbox, professional sign-off of content, a test by a security professional (13.3 says when one is proportionate).

### 10.3 A round

1. Run everything, areas A to H. Record the numbers: "140 of 140", never "all good".
2. For content: print a sample as plain text and give it to reviewers who have not seen the code's reasoning and who work each case out themselves. Two independent reviewers find more than one. **Check every finding against the code before changing anything**; reviewers are wrong too.
3. Fix what is confirmed. Each fix that can recur becomes a test, and the rule behind it is added to the plan's list of rules.
4. What stays open gets a story and a line in the record with the reason.
5. After the release, run the main checks again against the live site and record that too.

Every record says what was not run and why, and what a session cannot check at all. A round for a small change may run less than the whole plan when it names the areas it left out and why the change cannot touch them.

In the first project the first round found a wrong answer key in 9 of 234 generated questions that all automated tests had passed. Tests check what someone thought of; a read finds what nobody thought of.

### 10.4 A written record of generated content

When an app generates its content from rules, there is no list to review. Pin one: write the first N cases per topic as text into `docs/<something>-bank`, with everything a user sees and the expected answer, by a command (`npm run bank`). A test compares the files with what the code produces and fails when they differ. A change to a rule then arrives with a readable difference of every case it touched, and reading that difference is the review. The files are never edited by hand.

### 10.5 Checks that lie

Lessons that cost time:

- A check that hides the thing it measures reports zero. Make every check fail on purpose once.
- Pages a user visited earlier may stay in the page, hidden. Look for visible elements only.
- Content that arrives after the frame is not there at "load". Wait for the element that proves it.
- A restarted server needs a moment. Wait until it answers.
- A headless browser with software rendering says nothing about speed.
- A note in a document is not evidence. What the product says about itself is looked at on the live address.

### 10.6 Speed

Loading time is measured, never felt. `docs/PERFORMANCE.md` holds the method, the budgets and every measurement.

- **Two profiles, two visits.** A slowed phone and a computer; a first visit with an empty cache and a second visit. Per page: the first byte, the first and the largest paint, the time the page blocks, the time until every control answers, the processor time of the main thread, requests and bytes by kind, and what is not the site's own. The median of several runs.
- **Budgets are bytes and counts.** They do not depend on the machine, so a program can check them, and they are requirements of the specification.
- **A time is only compared within a pair:** the old build on one port and the new one on another, measured alternately in the same minutes. On a shared machine a time on the clock can differ by half from one minute to the next.
- **The document says what the numbers cannot say:** a machine far from the users, an older protocol on a local server, the browser's throttling, software rendering, no network in front of a local build.
- **A cause is something that was counted.** Each root cause is written down with the number that showed it, what was done, what that cost, what was examined and found fine, and what only the owner can change.

## 11. Branches, releases, deployment

- **`main` is the one long-lived branch**: default on GitHub, production on the hosting.
- **Work happens on a working branch**, short-lived, one per piece of work. A cloud session is given one. The hosting builds a preview for every push to it.
- **A release** is a fast-forward of `main` to a commit that passed the checks, the QA plan and the security test round, with the owner's agreement. Then: check that the deployment is ready and comes from that commit, open the live site, run the main checks against it, add a row to the releases table (version, commit, date, what, the QA round and the security test round that cover it, a migration if it carries one).
- **Rolling back** is promoting an earlier deployment on the hosting. The releases table says which commit is which version. A rollback of the hosting does not roll back the database: for a release with a migration the table says whether the version before it still runs.
- **A change that can lock every user out** (an access rule at the edge, a redirect, a policy header) is released in two steps: first it only observes and reports, then it enforces.
- **After the release** the working branch is removed once the owner has agreed, by the owner if the session cannot.
- **No other branch is kept.** A branch without a purpose is listed for the owner to delete.
- **Dependency updates** proposed by a bot are applied on the working branch, checked like any change, and released with the next release. The bot closes its own pull requests and removes its branches once the base has the versions; tell the owner beforehand, because that is a removal.
- **Tags** mark releases (`v1.0`). A cloud session cannot push them; the owner does, or a session on a computer.
- **What a cloud session cannot do**: push tags, delete branches, change repository settings, set the production branch on the hosting. These go into the handover with the exact clicks.
- **Checks on every push**: a workflow in `.github/workflows/checks.yml` runs the same check commands on the Git host for every push and pull request. Once it has passed for the first time, the owner can protect `main` so that it only accepts commits that passed.

## 12. Jira and Confluence

| Moment | Jira | Confluence |
|---|---|---|
| Project starts | Epic, first stories | Idea page with all parts of section 3, step 2 |
| Work is found | New story with "Done when" | |
| Work starts | Story updated if the plan differs from its text | |
| A decision is made | Comment on the story it settles | One line in the decision log, with the date |
| Work ends | Comment with what was done and how it was verified; transition to Done | |
| A release | Stories closed | "What is built" gets the version; "Where it stands" gets date, version, what was checked and what was not; the story table is brought up to date |
| Something waits for the owner | Story says exactly what, where, in which order | Marked "You" in the story table |

Rules: a story is closed only when every line of its "Done when" is true, and the closing comment says how each was shown. A story is never closed for the owner; work that only the owner can do stays open. Nothing secret goes into either tool.

## 13. Security and data

- Settings that are public by design (a publishable key, a project address) are still kept in environment variables and out of git, like every `.env` file. `.env.example` lists the names.
- Every table has row level security from the start, with a policy per role: a signed-in user reads and changes only their own rows. Check with the database's own security advisor after each schema change.
- The app works without an account wherever that is possible. Data that can stay in the browser stays there.
- No tracking, no advertising, no third-party scripts without a decision by the owner.
- A proxy in front of the hosting protects only the requests that pass it. When the product relies on it, the origin is locked (13.3).
- Before a site that collects personal data is announced publicly in Germany: Impressum (legal notice) and Datenschutzerklärung (privacy notice), and a mail provider of its own for sign-in mails. Section 13.2 has the whole list of what is settled before a product goes public.
- Third-party material (pictures, textures, catalogues) is used only with a licence that allows it, and its source is recorded in `docs/`.

### 13.1 Security in every step

Security has a part in each step of the sprint path and a step of its own before the release (13.3). The security architect (`security-architect`) carries both, and a step counts as done only when its part is true.

| Step | What the security architect does | Done when |
|---|---|---|
| Specification | A short threat model in `docs/spec/spec.md`: what is worth protecting, who could misuse it, the three most likely abuses. Data classification: personal data yes or no, and where it is stored. Sign-in and roles. What must never happen. In `docs/SECURITY.md`: every baseline control marked "applies" or "does not apply", and the extended controls put to the owner. | The owner confirmed the list of what must never happen, each abuse points to a requirement, and every control has its mark. |
| Design | Trust boundaries in the architecture diagram. Secrets in the hosting's environment variables, never in the repository; `.env.example` holds names only. Row level security on every table, with a policy per role and a test per policy. Least privilege for tokens and connectors. Which third party gets which data. Security headers and content security policy. Rate limits on anything that costs money or sends messages. In `docs/SECURITY.md`: the lists of entry points, public names and outside hosts, and the origin lock when a proxy is a protection the product relies on. | Every table has its policies named, every secret has a home, every costly action has a limit with a number, every entry point has its audience. |
| Build | Input validated at the boundary, parameterised queries, no secret in client code (in Next.js only `NEXT_PUBLIC_` names reach the browser), `npm audit --omit=dev` or the stack's equivalent with a pinned lockfile, the settings' deny list for secret files, no personal data in logs. | The audit and the policy tests run with the checks and pass. |
| QA | The automated security set, area H, in every QA round: the database advisor reports no error; every policy has a test that proves a user cannot read or change another user's rows; a signed-out and a wrong-user request to every entry point is refused; the response headers are checked; the repository history and the built client output are scanned for secrets; the dependency audit and the framework's security page are read. | All six are in the record with numbers, and every finding is a story with a severity. |
| Security test | The dedicated round (13.3), planned and led by the security architect, who does not fix its findings. | `docs/SECURITY_TESTS.md` has a round for the commit that is to be released, every control that applies has a result, and the fixes were retested by someone who did not make them. |
| Release | The gate: no open finding of severity critical or high; a round recorded for the commit that is released; no blocker failed or untested and no control without a result; a secret that ever reached the repository or a log was rotated; the findings and what was not tested are in `docs/SECURITY_TESTS.md` and the handover. | All of them are true. |

Severity has four levels. **Critical:** a stranger can read, change or delete other people's data or act as the owner, or a working secret is public. **High:** the same with a condition, cost without a limit, or a main protection that is missing or can be bypassed. Both block the release. **Medium:** a layer of protection is missing and no way to exploit it is known; it gets a story with a date or the owner's written acceptance. **Low:** hardening.

Rules: a finding is a story in the tracker with a severity. A finding is never fixed silently. Testing happens only against the owner's own project, never against anything the owner does not own. Attack tests run against a local build and a test database; the live site and the preview address get verification only, unless the provider's rules allow more and the owner agreed.

### 13.2 The launch checklist

Before a product is shown to the public for the first time, eleven points are settled. They are applied with judgement and never forced. For each point `docs/LAUNCH.md` records one of two verdicts: **applies**, with the document, page or test that settles it, or **does not apply**, with the reason. A point that does not apply is not built: a site that stores nothing for tracking gets no cookie banner, and a product that sells nothing gets no refund policy.

| # | Point | Typically does not apply when |
|---|---|---|
| 1 | Privacy policy | Nobody but the owner can reach the product. |
| 2 | Terms of service | There is nothing to use, rely on or sign in to. |
| 3 | Refund policy | Nothing is sold. One sentence in the terms says so. |
| 4 | Cookie policy | Everything stored on the device is needed for a function the visitor asked for. A section of the privacy policy lists it. |
| 5 | Cookie consent banner | Nothing is stored or read for tracking, advertising or statistics. |
| 6 | Check form consents | There is no form. |
| 7 | Collect only needed data | It always applies. |
| 8 | Audit third-party SDKs | It always applies. |
| 9 | Remove dark patterns | It always applies. |
| 10 | No hidden fees | Nothing is sold. The product then says that it is free. |
| 11 | Say what the product costs and what it tracks, in one line, where people see it | It always applies to a public product. |

Who does what: the intake asks who is responsible for the product, how people reach them and whether anything is sold (`build`, questions 6 and 14). The security architect answers points 6 to 8 from the code and the project settings and writes the facts into `docs/PRIVACY_AUDIT.md`, with file references: every place where the product stores or sends something, with where, what, why and for how long, and the sentence of the privacy policy it has to match. The privacy policy says nothing those facts do not support, and the audit changes in the same commit as anything the product starts to store or send. A statement of the site about itself is checked against the running site, before it is published and after every release: a proxy or a host adds scripts and cookies of its own, and a note in a document is not evidence. The product manager writes the one line of point 11 and keeps it true. The release manager holds the gate: no verdict is missing before the first public release, and a point that could not be judged is named in the question to the owner.

The checklist is run again after a change to what is stored, to who receives data, to the sign-in, to a price or to tracking. The full text, with what to produce and how to check each point, is `references/launch-checklist.md` of the plugin. It is not legal advice: where a verdict rests on a reading of the law, the record says so and the owner decides whether a lawyer reads it.

### 13.3 The security baseline and the dedicated security test round

Security is specified, built and tested, in that order, and the test is a step of its own.

**The baseline.** `references/security-baseline.md` of the plugin holds the controls every product has to meet: each one a statement that can be checked, with its reason and the way to verify it, for any stack and with notes for the default stack. Baseline controls cost work and nothing else. Extended controls cost money, need a product from outside or change daily use; the security architect puts each to the owner with what it costs and when it becomes proportionate, and the owner decides. The page also lists the ten failures typical of applications built with an assistant, each with a quick check, and the eleven go-live blockers that are never waived.

**The specification.** Every project has `docs/SECURITY.md`, written at design time and before code: the threat model carried through to the controls, the lists of entry points, public names and outside hosts, every control with its status, the owner's decisions on the extended controls, the steps only the owner can do, and the accepted risks.

**The origin lock.** A proxy in front of the hosting protects only what passes it, and most hosts hand out an address of their own. When the product relies on the proxy, a secret that the proxy adds to every request is checked at the host's own edge, previews sit behind the host's sign-in, and the lock is proven from outside on every kind of answer. The pattern is in the baseline, section 6.

**The dedicated round.** After QA and before the release, the security architect leads a security test round along `references/security-testing.md`. Its rules:

- The testers did not write the code and do not get the builder's reasoning. A confirmer tries to refute each finding before it is fixed. Someone else fixes, and the confirmer retests, or better a further agent with fresh context, who also reads the fixes for new flaws. A fixer never closes a finding. The security architect does not fix its own findings.
- A hosting plan may forbid tests against the live site. Attack tests then run against a local production build and a test database, and the live address gets verification only.
- Every control that applies gets a result. "Not tested" is a result of its own, written down with its reason, and it counts as open.
- A full round runs before the first go-live, before every release that touches sign-in, data, admin functions, a new entry point, headers, the proxy or a new outside service, once a year and after an incident. Every other release gets a short round: a fresh read of the diff, the automated set, and the live half after the release.
- `docs/SECURITY_TESTS.md` is ready to run as it comes: the rules of engagement, the roles, a test plan with an id per test, the form of a finding, the gate and the block to copy for a round. A project fills in the places marked "Fill in". The record names the commit that was tested, what was not covered, and which model or person held each role. The confirmer writes the result into `docs/security/last-round.json` as well, in a form a program can read.

**The gate.** The release manager refuses a release with an open finding of severity critical or high, with a round that was not run, with a record for another commit, or with a blocker that failed or was not tested. The push guard says so in its question when the record holds no round for the commit that is pushed.

**What agents cannot conclude.** A round by agents reports what it covered and what it could not. The owner's accounts, real devices and business rules nobody wrote down stay with a person. A test by a security professional is an extended control; `references/security-testing.md`, section 9, says when one is proportionate.

## 14. How a session reports

- **While working**: one numbered log line per step, saying what was done or found, including which connector or skill was used.
- **At the end**: the result first; what was verified, with numbers; what was not verified and why; what waits for the owner, in order; assumptions in their own section at the bottom.
- **Facts about tools, versions and services** are checked against the current documentation and cited. A confidence level is given only where it adds something.
- **No softening and no selling.** If something failed, was refused or was skipped, that is said plainly, with the output.
- **If an approach is poor, say so** and propose a better one. If it is sound, say that and move on.

## 15. Checklists

### 15.1 New project

- [ ] The intake questions of the `build` skill, step 3, are answered
- [ ] Confluence overview page with page properties, kickoff prompt and decision log
- [ ] Jira epic and first stories with labels and "Done when"
- [ ] Repository created; first commit on `main`; `main` pushed first
- [ ] `AGENTS.md` and `CLAUDE.md` at the root; the project section of `AGENTS.md` has its ten parts
- [ ] `.claude/settings.json`: attribution off, allow list, five hooks registered; each hook tested by pipe
- [ ] `docs/` with HANDOVER, PROCESS, DEVELOPMENT, QA, PERFORMANCE, SECURITY, SECURITY_TESTS, PRIVACY_AUDIT, LAUNCH, `docs/spec/` with spec, design, build plan, and `docs/security/` with the list of entry points and the result of the last round
- [ ] `.claude/skills/` with the seven roles: engineering-manager, project-manager, product-manager, security-architect, qa-analyst, release-manager, technical-writer
- [ ] The sections "Security" of `docs/spec/spec.md` and `docs/spec/design.md` are filled, and `docs/QA.md` has area H
- [ ] `docs/SECURITY.md` marks every baseline control "applies" or "does not apply", and the owner decided on the extended controls
- [ ] `.gitignore` and `.env.example`
- [ ] `.github/workflows/checks.yml` with the project's own check commands and the dependency audit; its first run passed
- [ ] Hosting connected after `main` existed; production branch is `main`
- [ ] Database in the region the data must stay in, with row-level access rules
- [ ] Identifiers recorded in `docs/DEVELOPMENT.md`

### 15.2 Audit of an existing project

- [ ] Default branch and production branch are `main`; no branch without a purpose
- [ ] `AGENTS.md` and `CLAUDE.md` at the root, current, with the working agreement and the hooks table
- [ ] The five hooks exist, are registered in `.claude/settings.json` and answer a piped sample event
- [ ] The seven project skills are in `.claude/skills/` under their role names: `engineering-manager`, `project-manager`, `product-manager`, `qa-analyst`, `release-manager`, `technical-writer`, `security-architect`
- [ ] The documents exist and describe the product as it is today: `docs/HANDOVER.md`, `docs/PROCESS.md`, `docs/DEVELOPMENT.md`, `docs/QA.md`, `docs/PERFORMANCE.md`, `docs/SECURITY.md`, `docs/SECURITY_TESTS.md`, `docs/PRIVACY_AUDIT.md`, `docs/LAUNCH.md`, `docs/spec/spec.md`, `docs/spec/design.md`, `docs/spec/build-plan.md`, and the two records `docs/security/entry-points.json` and `docs/security/last-round.json`
- [ ] A new session could continue from `docs/HANDOVER.md` alone
- [ ] Every open piece of work is a story with a "Done when" list
- [ ] An overview page names the live version and what was and was not checked
- [ ] A QA plan exists and has at least one recorded round
- [ ] The specification and the design each have their section "Security", filled; the QA plan has area H, and the last round recorded it
- [ ] `docs/SECURITY.md` gives every baseline control a status and every extended control a decision of the owner; no blocker is open
- [ ] `docs/SECURITY_TESTS.md` holds a security test round for the commit that is live, or the product is not released yet
- [ ] The check commands (lint, test, type check, build) exist and pass, locally and in a workflow on every push, together with the dependency audit and a secret scan
- [ ] No secret in the repository or its history; `.env.example` lists the names
- [ ] Commits carry the owner's identity with a noreply address and no tool attribution
- [ ] Identifiers of hosting, database, domain and tracker are recorded in `docs/DEVELOPMENT.md`

### 15.3 End of a session

- [ ] Checks pass
- [ ] Committed and pushed
- [ ] Stories updated or closed
- [ ] Confluence updated if something was released or decided
- [ ] `docs/HANDOVER.md` rewritten
- [ ] Report written, with what was not checked and the assumptions

### 15.4 Release

- [ ] The QA plan was run in full, areas A to H, and the round is recorded
- [ ] `docs/SECURITY_TESTS.md` holds a security test round for the commit that is released, full where the change needed one
- [ ] No open security finding of severity critical or high, no blocker failed or untested, no control without a result
- [ ] Before the first public release, and after a change to data, third parties, sign-in, price or tracking: every point of the launch checklist has its verdict in `docs/LAUNCH.md`
- [ ] The owner agreed to this release
- [ ] `main` brought forward
- [ ] Deployment ready and from the right commit
- [ ] Live site opened and checked; the live half of the security test round added to the record
- [ ] What the live address loads and stores was compared with the privacy notice, and `docs/PRIVACY_AUDIT.md` has the date
- [ ] Row in the releases table
- [ ] Stories closed, Confluence page updated, handover rewritten

## 16. What the first project taught

| What happened | What follows from it |
|---|---|
| The repository was started on a session branch, which became default and production. | Create `main` first (section 3, step 4). |
| Cars stood still in the 3D view after "Try again". Two things that belong together were matched by object identity, and one of them was rebuilt. | Match by id. Check motion with a script that fails when the picture does not change. |
| All tests passed while 9 of 234 questions had a wrong answer key. | A content read by independent reviewers is part of every release that touches logic or text. |
| Reviewers reported findings that were wrong. | Check every finding against the code before changing anything. |
| A question was marked false with no reason, and nothing said which manoeuvre was meant. | Every answer shows its reason. Whatever decides the answer and is hard to see is also said in words. |
| A push to production was bundled with registering the guard that would have asked about it, and was refused. | Ask the owner. A guard is never registered and bypassed in one step. |
| Applying two dependency updates made the bot close its pull requests and remove its branches. | An action whose side effect is a removal is announced before it is taken. |
| A first check of the playback reported 0 % because it hid the whole picture. | Make every check fail on purpose once. |
| Settings on GitHub and the hosting could not be changed from a cloud session. | Write the exact clicks into the handover and the story, and say so early. |
| After a new build, the server that was still running served the old files and answered errors for the new ones. A dozen browser checks failed and looked like bugs in the page. | Stop the server by its process, start it again, wait until it answers. When many checks fail at once, suspect the setup before the code. |
| A learning section in a foreign language passed every automated check with wrong advice in eleven places and nine faulty sentences. | Content in a language is read in full by independent reviewers who check facts against sources and words against a dictionary. Each finding is verified before a change. Nothing is added from memory: every entry names the page it was taken from. |
| The view switch that was added to a picture lay over a sign on a phone. | Whatever is laid over a picture gets a rule and a test for what may never be under it. |
| A document said that a setting of a service was off. Nobody had looked, and it was on. | What the product says about itself is checked against the running site, before it is published and after every release. A note is not evidence. |
| Every page carried the heaviest part of the product for several versions, because one shared file imported it. Nothing showed it until the bytes were counted. | What a page loads is counted, and a release keeps budgets in bytes and requests (10.6). |
| Two builds measured one after the other on a busy machine differed by half, with no change between them. | A time is compared only within a pair of builds measured alternately in the same minutes. |
| The owner went to sleep and wanted the work to go on. | Ask every open question before, as choices. Record a release approval as a dated file that ends by itself. Park a blocker in the handover and go on with what does not depend on it. |

Credits: Syed Ishaq B. | ishaqzafar.com
