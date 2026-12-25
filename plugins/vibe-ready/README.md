# vibe-ready

A Claude Code plugin that starts a software project from the ground up, or aligns an existing one, and runs it with the roles of a software shop, so that any later session, on any computer, can continue it. It packages the working method of the claude-ready repository: a preflight for tools and connectors, a multiple-choice intake, a tracker with stories that say when they are done, a repository skeleton with rules, hooks and documents, spec-driven sprints with security built into every step, QA rounds with a written record, a dedicated security test round before every release, releases the owner agrees to, and a handover at the end of every session.

The stack it sets up and checks: GitHub, Vercel, Cloudflare, Supabase and Atlassian (Jira and Confluence), with a documentation server for current framework docs.

## Install

In Claude Code:

```
/plugin marketplace add KeyboardMonkey/claude-ready
```

```
/plugin install vibe-ready@claude-ready
```

From a shell:

```bash
claude plugin marketplace add KeyboardMonkey/claude-ready
```

```bash
claude plugin install vibe-ready@claude-ready
```

For cloud sessions (Claude Code on the web), add the marketplace to your Claude account: claude.ai, Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready`. Create an empty repository for the project first and start the session on it.

The kit does not rely on the plugin reaching a chat in the Claude apps. There, tell the assistant to read `BOOTSTRAP.md` of the claude-ready repository and follow it; where the app offers it, the skills can also be uploaded one by one.

## Commands

Type one command: `/vibe-ready:build`. It checks the prerequisites first and walks you through what is missing, one step at a time. In an empty folder it then starts the project from the ground up. In a folder that already holds a project it compares the project with the operating model, shows the differences as a table and changes a file only after you agreed to it.

The skills are named after the roles of a software shop:

| Command | The role | What it does |
| --- | --- | --- |
| `/vibe-ready:build` | The start command | Starts a project from the ground up, or aligns an existing one: preflight, intake, tracker, repository, wireframe, hosting and database, first sprint. |
| `/vibe-ready:devops-engineer` | DevOps engineer | Checks tools, connectors, plugins, skills, settings, rules and hooks, and walks the owner through what is missing. |
| `/vibe-ready:cto` | CTO | Compares an existing project with the operating model and brings it in line after your go-ahead, file by file. |
| `/vibe-ready:engineering-manager` | Engineering manager | Says where the project stands at the start of a session and what is next. |
| `/vibe-ready:project-manager` | Project manager | The orchestrator: plans the sprint in the tracker and runs it through the fixed path, calling the other roles at their step. |
| `/vibe-ready:product-manager` | Product manager | Takes feedback in and turns it into stories with acceptance criteria and priorities. |
| `/vibe-ready:security-architect` | Security architect | Owns the security specification, builds security into the specification, the design, the build, QA and the release, and leads the dedicated security test round. |
| `/vibe-ready:qa-analyst` | QA analyst | Runs the QA plan and keeps its record. |
| `/vibe-ready:release-manager` | Release manager | Releases after the owner's yes and verifies the live result. |
| `/vibe-ready:technical-writer` | Technical writer | Rewrites the handover and keeps the documents true. |

`/vibe-ready:build` copies the last seven into the new repository as `.claude/skills`, where they are typed without the prefix (`/project-manager`). Cloud sessions load a repository's own skills and hooks but not the plugins named in its settings, so the project keeps working there.

## What is inside

```
vibe-ready/
  .claude-plugin/plugin.json
  skills/<name>/SKILL.md        the ten roles
  references/
    playbook.md                 the method in full, with the reasons
    stack.md                    setting up and checking each service
    environments.md             terminal, desktop, cloud and chat; Windows, macOS, Linux
    launch-checklist.md         eleven points to settle before the first public release
    security-baseline.md        the security controls: baseline, extended, typical failures, the origin lock
    security-testing.md         the dedicated security test round before go-live
  templates/
    global/AGENTS.md            the user-level rules
    project/                    what a new repository gets: AGENTS.md, CLAUDE.md, .claude/, docs/
      docs/                     the document templates, listed below
```

The project hooks are Node scripts registered in exec form, so the same files run on Windows, macOS, Linux and in cloud sessions.

## The document templates

Every document a project needs comes as a template that is ready to use, in `templates/project/docs/`. Each holds the method in full, and `<...>` marks what the project fills in. `/vibe-ready:build` copies all of them into the new repository in its step 5, to the same path under `docs/`. `/vibe-ready:cto` proposes each one that an existing project lacks. Without the plugin, the project installer of the claude-ready repository does the copying (`setup/<system>/project/install.sh <path to the repository>`).

The steps are those of the sprint path: 1 Plan, 2 Specify, 3 Design, 4 Build plan, 5 Build, 6 Check, 7 Security test, 8 Release, 9 Hand over.

| Template, and where it lands | What it is for | Written at which step | Kept by |
| --- | --- | --- | --- |
| `docs/HANDOVER.md` | Where the project stands, what is next, what waits for the owner. | 9: rewritten at the end of every session | Technical writer |
| `docs/PROCESS.md` | How the work is done: principles, the documents, the nine steps, feedback, hooks. | At the start; changed when the way of working changes | Project manager |
| `docs/spec/spec.md` | The specification: numbered requirements in groups, owner decisions marked with their date, constraints, security. | 2 | Project manager; security architect for section 6 |
| `docs/spec/design.md` | The design: interface and speed rules, architecture, decisions, security, testing, known simplifications. | 3 | Project manager; security architect for section 6 |
| `docs/spec/build-plan.md` | The milestones, the smallest releasable version first. | 4 | Project manager |
| `docs/DEVELOPMENT.md` | Setup, commands, security checks, identifiers, branches, the releases table, rolling back. | 5 for commands and identifiers; 8 for the releases table | Whoever changes a command; release manager |
| `docs/QA.md` | The QA plan with areas A to H, the rules that came out of findings, and the record of every round with what was checked and what was not. | 6 | QA analyst |
| `docs/PERFORMANCE.md` | Speed: how loading time is measured (profiles, first and second visit, what is recorded), the budgets, before and after, root causes, what was done, what was not verified. | 6, when a change touches what pages load; 8 for the live measurement | QA analyst |
| `docs/SECURITY.md` | The security specification: threat model, every baseline control with its status, the extended controls with the owner's decisions, accepted risks. | 2 and 3, before code is written | Security architect |
| `docs/security/entry-points.json` | Every way into the server side, with its audience and the place of its check, for a test to read. | 3, and in the commit that adds an entry point | Security architect |
| `docs/SECURITY_TESTS.md` | The dedicated security test round, ready to run: rules of engagement, the roles, the phases, a test plan with an id per test, severity, the form of a finding, the gate, and the block to copy for a round. | 7 | Security architect leads; the confirmer writes the record |
| `docs/security/last-round.json` | What the last security test round ended with, in a form a program can read. | 7, at the end of the round | The confirmer |
| `docs/PRIVACY_AUDIT.md` | Every place the product stores or sends something: where, what, why, how long, and the sentence of the privacy notice it has to match. | In the commit that stores or sends something new; 8 for the check against the running site | Security architect |
| `docs/LAUNCH.md` | The launch checklist: eleven points, each with its verdict. | 8, before the first public release | Release manager |

Inside a project the same list is `docs/PROCESS.md`, section 2, because a project's own skills cannot read this page.

## Security

Security is specified, built and tested, in that order.

- `references/security-baseline.md` is the catalogue: baseline controls that cost work and nothing else, extended controls that are decided with the owner, the ten failures typical of applications built with an assistant, and the origin lock for an application behind a proxy. It is written for any stack, with notes and sources for the default one.
- Every project gets `docs/SECURITY.md`, the security specification the security architect writes before code is written, and `docs/SECURITY_TESTS.md`, which holds the method of the security test round in a form that is ready to run, with a test plan and the record of every round. Two files under `docs/security/` hold the list of entry points and the result of the last round for a program to read.
- `references/security-testing.md` is the procedure of the dedicated round before go-live: rules of engagement, testers who did not write the code, a confirmer who tries to refute each finding before it is fixed, severity, tools, and what agents cannot conclude.
- The release manager refuses a release with an open finding of severity critical or high, without a round, or with a record for another commit. The push guard says so in its question to the owner.

## Versions

| Version | What changed |
| --- | --- |
| 2.2.0 | The document templates are complete and easy to find: a table of all of them in both READMEs, the playbook and the guide. Four new files in every project: `docs/PERFORMANCE.md`, `docs/PRIVACY_AUDIT.md`, `docs/security/entry-points.json` and `docs/security/last-round.json`. `docs/SECURITY_TESTS.md` now carries the whole method of a round: a retester among the roles, a test plan with an id per test, the form of a finding, "not tested" as a result of its own, and what the rounds have taught. The other templates gained what a first project had to invent: requirements in groups with the owner's decisions marked, speed rules, security checks, rolling back and the releases table with its rounds, and "what was not run, and why" in every QA round. |
| 2.1.0 | The security baseline and the dedicated security test round. The path of a sprint has nine steps, with "Security test" between QA and the release. Two more documents in every project, `docs/SECURITY.md` and `docs/SECURITY_TESTS.md`. Severity has four levels. The push guard names a missing round. An interface rule: a block that is a link reacts as a whole. |
| 2.0.0 | The plugin is called `vibe-ready`, and its skills are named after roles. |

## Name

The repository and the marketplace are called claude-ready. The plugin is called `vibe-ready`; plugin names that begin with "claude-" are reserved. Until version 2.0.0 the plugin was called `ready` and its skills had other names. People who installed `ready@claude-ready` install `vibe-ready@claude-ready` once. The marketplace carries a `renames` entry from `ready` to `vibe-ready`, which moves the entry in a user's settings to the new name.

| Until 1.0.0 | From 2.0.0 |
| --- | --- |
| `build` | `build` |
| `doctor` | `devops-engineer` |
| `adopt` | `cto` |
| `resume` | `engineering-manager` |
| `sprint` | `project-manager` |
| `feedback` | `product-manager` |
| `qa` | `qa-analyst` |
| `release` | `release-manager` |
| `handover` | `technical-writer` |
| (new) | `security-architect` |

## Licence

MIT. The licence text is the file `LICENSE` at the root of the claude-ready repository.

## Credits

Method and kit by Syed Ishaq B. | ishaqzafar.com
