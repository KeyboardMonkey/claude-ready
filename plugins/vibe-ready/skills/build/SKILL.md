---
name: build
description: The start command of vibe-ready. Sets a software project up from the ground up, or brings an existing one in line. Use when the user wants to build, start, create, kick off, bootstrap, scaffold or set up a new project, a new app, a site, a tool or an automation, wants to vibe code something or build it from scratch, or says "bring this project in line", "align this project" or "adopt this structure". First checks the prerequisites (tools, connectors, plugins, skills, settings) and walks the owner step by step through what is missing. In an empty folder it then runs the intake, sets up tracker, repository, hosting and database, scaffolds the rules, hooks and documents with security built in, shows a wireframe before building, and starts the first sprint. In a folder that already holds a project it compares the project with the operating model, shows the differences as a table and changes a file only after the owner agreed to it.
---

# Build: start a project from the ground up, or align an existing one

`build` is the start command of this plugin. You act as the lead of a small software shop on the day a project begins: you set the project up so that any later session, on any computer, can continue it, and you call the other roles at their step. Work through the steps in order. Log each step in one or two lines as you do it. Never skip a step silently: if one cannot be done, say why, offer two or three options, and wait.

## What this command does

**1. It checks the prerequisites first, always.** This is the DevOps engineer's procedure (`skills/devops-engineer/SKILL.md`): tools, connectors, plugins, skills, settings. For everything that is missing:

- What you can do yourself, you do, and you say what you did.
- What only the owner can do (a sign-in, a connector, an account or repository setting), you give as step-by-step instructions: the exact clicks or the exact command, one step at a time. Wait for the owner to confirm each step before you give the next, then run that item's check again.
- You go on only when the preflight is settled: every item is ready, or the owner declined it and its fallback is recorded.

**2. Then it looks at the folder, and takes one of two ways.**

| What the folder holds | What you do |
| --- | --- |
| Nothing, or no project yet: no commits, no source files, none of the kit's files | **From the ground up**: steps 2 to 9 below. |
| A project: commits, source files, or the kit's own files (`AGENTS.md`, `CLAUDE.md`, `.claude/`, `docs/HANDOVER.md`) | **Alignment**: do not start from scratch. Follow the CTO's procedure (`skills/cto/SKILL.md`). |

Find out with `git log --oneline -5`, `git status --short` and a listing of the folder. If it is unclear, for example one commit that holds only a README or a licence, ask the owner which of the two it is.

**Alignment, in short.** Compare the project with the operating model. Show the owner the differences as one table: what exists, what is missing, what differs, what you propose. Consult the owner on every open point. Change or overwrite a file only after the owner agreed to that file. Nothing is deleted without a yes. The same holds when `build` is invoked in the middle of a project that already follows an older form of this structure.

## The roles this command calls

| Role | Skill | Called at |
| --- | --- | --- |
| DevOps engineer | `devops-engineer` | Step 1, the preflight |
| CTO | `cto` | Instead of steps 2 to 9, when the folder already holds a project |
| Security architect | `security-architect` | Steps 3, 6 and 7: intake, specification, design, hosting and data. Inside a sprint: the review of each feature and the dedicated security test round before a release |
| Project manager | `project-manager` | Step 8: the first sprint, and every sprint after it |
| QA analyst | `qa-analyst` | Inside a sprint, before a release |
| Release manager | `release-manager` | Inside a sprint, after the owner's yes |
| Technical writer | `technical-writer` | Step 9, and at the end of every session |
| Engineering manager | `engineering-manager` | At the start of every later session |
| Product manager | `product-manager` | Whenever feedback comes in |

With the plugin a role is typed as `/vibe-ready:<skill>`. Inside a project that carries its own copies it is typed without the prefix, for example `/project-manager`.

## Files you will need

All inside this plugin (this file sits in `skills/build/`; the plugin root is two folders up):

- `references/playbook.md`: the method in full, with the reasons. Read it once before step 3.
- `references/stack.md`: how each service of the stack is set up and checked.
- `references/environments.md`: what differs between the terminal, the desktop app, cloud sessions and chat, and between Windows, macOS and Linux.
- `references/launch-checklist.md`: the eleven points to settle before the first public release, each with when it applies and when it does not.
- `references/security-baseline.md`: the security controls every product has to meet, the extended ones that are decided with the owner, and the origin lock for an application behind a proxy.
- `references/security-testing.md`: the dedicated security test round before go-live.
- `templates/project/`: the files every new repository gets.
- `templates/global/AGENTS.md`: the user-level rules.

If you cannot read those folders (for example in a chat without file access), read them from the public repository instead: `https://github.com/KeyboardMonkey/claude-ready`, folder `plugins/vibe-ready`.

## In a chat without a shell

You cannot run commands, commit or test a hook there. Do steps 1 to 4 and 6 as written; in step 1 the DevOps engineer's checks for a chat apply. For step 5 produce the files for download in the same folder layout with the placeholders filled, and give the owner the commands to run: `git init -b main`, the hook test, the commit, the push. Leave `{{SIGNATURE_B64}}` standing and give the owner the command that produces it:

```bash
printf '%s' '<the signature line>' | base64
```

```powershell
[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes('<the signature line>'))
```

For step 7 give the clicks. Step 8 needs a session with a shell; say so. In step 9 write `docs/HANDOVER.md` for download and say that nothing was run.

## Step 1: preflight

Run the `devops-engineer` skill of this plugin (`/vibe-ready:devops-engineer`) or follow its file `skills/devops-engineer/SKILL.md`. It finds out where you are running and checks every tool, connector, plugin, skill and setting the method uses.

- Everything required is there: go on.
- Something is missing and you can set it up yourself: do it, say what you did, and check again.
- Something is missing that only the owner can set up: give the exact clicks or the exact command from `references/stack.md` and `references/environments.md`, one step at a time. Wait until the owner confirms the step, then give the next. After the last step of an item, run its check again.
- The owner does not want a service: record the choice and use the fallback the DevOps engineer names (for example a `docs/BACKLOG.md` file when there is no tracker). Do not pretend the service exists.

Do not create anything before the preflight is settled. When it is settled, look at the folder as described at the top: an existing project goes to the `cto` skill from here, a new one goes on with step 2.

## Step 2: who the owner is

Ask, as multiple choice where a choice exists:

1. The Git identity for commits: the GitHub user name and the GitHub noreply address (GitHub, Settings, Emails; it has the form `ID+USERNAME@users.noreply.github.com`). Commits use this identity and never a personal address.
2. Whether generated files carry a signature, and its text. Optional.
3. Whether the user-level rules are installed on this computer (`~/.claude/AGENTS.md` and `~/.claude/CLAUDE.md`). If they are missing and this is a local session, offer the installer of the claude-ready repository (`setup/<system>/global/`, see its README): it also installs the `CLAUDE.md` that imports the rules, the settings and the hooks. Without a clone, write `~/.claude/AGENTS.md` from `templates/global/AGENTS.md` with the placeholders filled, and `~/.claude/CLAUDE.md` with the one line `@AGENTS.md` if no such file exists. A cloud session has no user-level files; skip this there.

Skip the questions of this step that were already answered, for example when the installer was run a moment ago.

Keep these values out of every request to an outside service unless that service needs them (GitHub needs the commit identity).

## Step 3: intake

Ask the fourteen questions below, each as a choice between named options with the recommended one first. One decision per question. Never fewer than ten.

1. What it is, for whom, and the one thing it must do well.
2. The core jobs a user comes to do.
3. What success looks like, in something that can be checked.
4. The smallest version worth releasing.
5. What is out of scope.
6. Which data it stores and whose, and whether any of it is personal data (a name, an address, an email address, a location, anything that points to one person). This decides the database region, the access rules and the legal pages. For a product that will be public, also who is named on its pages as responsible and how people reach them: the name, a contact address, and whether a postal address is published.
7. Integrations with other services.
8. Where it runs and under which address. Default: Vercel for a web app, Supabase for data in the region the data must stay in, a subdomain through a CNAME at Cloudflare.
9. Sign-in and security: whether people sign in, by which method, which roles exist, and who may see and change what.
10. Limits: budget, time, and the things that must never happen (for example one user reading another user's data, or a bill that grows without a cap).
11. Private or public repository. Default: private.
12. The short name. It becomes the repository name, the tracker label `app-<name>`, the story prefix and the title of the overview page.
13. Where the work is tracked: which Jira project (list the existing ones, or offer to create one) and which Confluence space and parent page for the overview page. Without a tracker: `docs/BACKLOG.md`.
14. Whether the project is personal and non-commercial or commercial, and whether anything is sold: free with every feature, or paid, and for what. The answer weighs on fair use and licences, and it is recorded in the specification as an owner decision.

Then ask:

- Which existing apps feel the way this one should, and what the user likes about each.
- Which guardrails to enforce beyond the five standard hooks (multi-select).
- Which skills and plugins to use in this project's sessions. List the relevant ones that are available first (multi-select).

Do not assume an answer. If the user says "you decide", decide, say what you chose and why, and record it as your choice.

The answers to questions 6, 9 and 10 are the security architect's input. Read the section "Specification" of `skills/security-architect/SKILL.md` now, and ask what it still needs before you go on. The answer to question 8 says whether a proxy stands in front of the hosting. If the owner relies on it as a protection, record that: the design then locks the origin.

The answers to questions 6 and 14 on who is responsible, how people reach them and whether anything is sold go into section 1 of `docs/LAUNCH.md` in step 5. Never invent a name, a contact or an address: what is published about the owner is the owner's decision.

## Step 4: tracker and overview page

With the Atlassian connector (see `references/stack.md`, Atlassian), in the Jira project and the Confluence space the owner named in question 13:

1. Create the overview page in Confluence with these parts: page properties (status, for, priority, type, data, epic, repository, live address), a summary panel, problem and audience, what is built, out of scope, data and security, stack, where it stands, the story table, the kickoff prompt for a new session, the decision log.
2. Create one epic in Jira for the project and the first stories under it. Summary `<PREFIX> <n> · <Title>`. Labels `app-<name>`, one of `area-app`, `area-setup`, `area-deploy`, and `agent-ready` or `needs-spec`. Description in Markdown with why, what, and a list headed **Done when**.

Without a tracker: create `docs/BACKLOG.md` with the same stories and the same "Done when" lists, and say that this is the fallback.

Nothing secret goes into either tool.

## Step 5: repository

1. Create the repository (GitHub connector or `gh repo create`), private unless decided otherwise. If neither is available, give the user the clicks and wait. In a cloud session the repository has to exist before the session and be the one the session was started on. If this session runs on another repository or on none, stop here: give the owner the clicks to create an empty private repository, to give the Claude GitHub App access to it and to start a new session on it. Write the intake answers into the overview page first so that nothing is lost; without a tracker, give them to the owner as text for the new session.
2. Start on `main`: `git init -b main` in a new folder, or check out `main` in a clone of the empty repository. Never make the first commit on a session branch.
3. Copy everything from `templates/project/` into the repository. Rename `gitignore` to `.gitignore`. Keep the folder layout exactly: `AGENTS.md` and `CLAUDE.md` at the root, `.claude/settings.json`, `.claude/hooks/`, `.claude/skills/`, `docs/`, `docs/spec/`, `docs/security/`. Every file under `docs/` is a template that is ready to use: it holds the method, and `<...>` marks what this project fills in. The plugin's `README.md`, section "The document templates", says what each one is for and at which step of the path it is filled. Write a `README.md` of a few lines: what the project is, how to run it, and that `docs/HANDOVER.md` is read first.
4. Fill in every `<...>` placeholder you can from the intake and every `{{...}}` placeholder from step 2. Leave none standing that you have an answer for; list the rest in the handover. If the owner wants no signature, replace the text under the heading `### Signature` in `AGENTS.md` with the one line "This project carries no signature." so that no later session asks again. Then remove the sentence that begins "Replace every `<...>` placeholder" from the first paragraph of `AGENTS.md`: it is an instruction for this step and would be read as an order in every later session.
5. Adapt `.claude/settings.json`: the allow list gets this project's own check commands. Put the same commands into `.github/workflows/checks.yml`, which runs them on the Git host for every push, together with the dependency audit. Pin each action of the workflow to a full commit hash, read from the action's own repository on that day. Adapt `PRODUCTION` in `.claude/hooks/guard-push.mjs` if the production branch is not `main`.
6. Test each hook by piping a sample event into it, for example:

```bash
echo '{"tool_input":{"command":"git push origin HEAD:main"}}' | node .claude/hooks/guard-push.mjs
```

7. Commit with the identity from step 2, set on the command itself. This is the first commit, and it holds the whole skeleton:

```bash
git -c user.name="<user>" -c user.email="<noreply address>" commit -m "Set up the project skeleton"
```

8. **Push `main` first.** The Git host takes the first pushed branch as default, and the hosting takes the default as production. A project that starts on a session branch needs a manual repair of both settings later. The push guard asks, and adds that `docs/SECURITY_TESTS.md` holds no round for this commit. That is expected for the skeleton, which holds no application code; say so to the owner. In a cloud session that was given its own working branch, say so and ask the owner to confirm that pushing `main` first is allowed.
9. Look at the first run of the workflow on the Git host and fix what fails.

No reference to an AI tool as author or contributor, anywhere.

## Step 6: show before building

Make these, show them, and wait for the owner's feedback on each. This is where the product is shaped; code comes after.

1. A flowchart of the journey through every major function, saved in `docs/spec/diagrams/`.
2. A dataflow and architecture diagram covering app, infrastructure and networking, saved in `docs/spec/diagrams/`.
3. A low-fidelity, clickable wireframe of the main screens: one self-contained HTML file at `docs/spec/wireframe/index.html`, greyscale boxes, working navigation. Change it with the owner's feedback until they say it is right.

Write the intake into `docs/spec/spec.md` (numbered requirements, owner decisions with their date, among them the answer to question 14), the choices into `docs/spec/design.md`, and the milestones into `docs/spec/build-plan.md`, smallest releasable version first.

Then act as the security architect (`skills/security-architect/SKILL.md`, sections "Specification" and "Design"): fill the section "Security" of `docs/spec/spec.md` (threat model, data classification, sign-in and roles, what must never happen) and the section "Security" of `docs/spec/design.md` (trust boundaries drawn into the architecture diagram, where secrets live, row level security, least privilege, third parties, headers, rate limits). Then write the security specification, `docs/SECURITY.md`: every baseline control marked "applies" or "does not apply" with the reason, the lists of entry points (in `docs/security/entry-points.json`), public names and outside hosts, and the extended controls put to the owner as choices, each with what it costs and when it becomes proportionate. Show all three to the owner with the diagrams. The step is done when the owner has seen them, has decided on the extended controls, and no heading is left as a placeholder without a reason.

## Step 7: hosting, data, domain

Follow `references/stack.md` for each. In short:

1. Connect the hosting project to the repository after `main` exists. Check that the production branch is `main`.
2. Create the database project in the region the data must stay in. Switch on row level security before the first table holds data, with a policy per role, as the security section of the design says. Check with the database's own security advisor after each schema change.
3. Put the settings into the hosting project's environment variables and their names into `.env.example`. No secret goes into the repository, and nothing secret carries a name that reaches the browser.
4. Point the domain. Record every identifier (project ids, references, addresses) in `docs/DEVELOPMENT.md`.
5. Set what the security specification asks of the platforms, as far as the session can reach it (the DevOps engineer's section "Security groundwork"): previews behind a sign-in, secrets as write-only variables per environment, dependency alerts, the scans in the workflow, and the origin lock when a proxy is a protection the product relies on. What only the owner can do, such as the second factor on every account, goes into section 5 of `docs/SECURITY.md` and into the handover with the exact clicks.

What a session cannot reach (repository settings, production branch, DNS, mailboxes) goes into the handover with the exact clicks. Do not look for a way around.

## Step 8: first sprint

Mark the milestones that steps 5 to 7 completed as done in `docs/spec/build-plan.md`. Run the `project-manager` skill on the first milestone that is still open, normally "First version". The project manager runs the sprint through the fixed path and calls the security architect, the QA analyst, the release manager and the technical writer at their step. A sprint ends with QA, the dedicated security test round, a release the owner agreed to, and a handover.

Before every release the security architect leads the security test round (`references/security-testing.md`): testers who did not write the code, a confirmer who tries to refute each finding before it is fixed, and a record in `docs/SECURITY_TESTS.md` for the commit that is released. The release manager refuses a release without it.

Before the first public release the release manager checks the launch checklist (`references/launch-checklist.md`): each of its eleven points has a verdict in `docs/LAUNCH.md`, "applies" with what settles it or "does not apply" with the reason. Nothing is built for a point that does not apply.

## Step 9: hand over

Run the `technical-writer` skill. End with a report: the result first; what was checked, with numbers; what was not checked and why; what waits for the owner, in order; assumptions in their own section.

## Rules that hold throughout

- A release is the owner's decision. Ask before the push that changes the live site.
- Ask before deleting anything: files, branches, tags, database rows, deployments, pages.
- One decision per question, as a choice between named options.
- Verify facts about tools, versions and services against the current documentation before stating them.
- If a tool refuses an action, that is a blocker: finish what does not depend on it, then ask. Never work around a hook or an access limit.
- Security is part of every step, and it has a step of its own before every release: the dedicated security test round. A finding is a story with a severity, and it is never fixed silently.

Credits: Syed Ishaq B. | ishaqzafar.com
