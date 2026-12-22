---
name: build
description: Start a new app or automation the claude-ready way. Checks that the tools, connectors, plugins and skills are in place and walks the user through anything missing, then runs the intake, sets up tracker, repository, hosting and database, scaffolds the rules, hooks and documents, shows a wireframe before building, and starts the first sprint. Use when the user wants to build, create or start a new project, app, site, tool or automation.
---

# Build: start a new project

You are setting up a project so that any later session, on any computer, can continue it. Work through the steps in order. Log each step in one or two lines as you do it. Never skip a step silently: if one cannot be done, say why, offer two or three options, and wait.

Files you will need, all inside this plugin (this file sits in `skills/build/`; the plugin root is two folders up):

- `references/playbook.md`: the method in full, with the reasons. Read it once before step 3.
- `references/stack.md`: how each service of the stack is set up and checked.
- `references/environments.md`: what differs between the terminal, the desktop app, cloud sessions and chat, and between Windows, macOS and Linux.
- `templates/project/`: the files every new repository gets.
- `templates/global/AGENTS.md`: the user-level rules.

If you cannot read those folders (for example in a chat without file access), read them from the public repository instead: `https://github.com/KeyboardMonkey/claude-ready`, folder `plugins/ready`.

## Step 1: preflight

Run the `doctor` skill of this plugin (`/ready:doctor`) or follow its file `skills/doctor/SKILL.md`. It finds out where you are running and checks every tool, connector, plugin and skill the method uses.

- Everything required is there: go on.
- Something is missing: walk the user through setting it up, one item at a time, using the exact steps in `references/stack.md` and `references/environments.md`. After each item, check again.
- The user does not want a service: record the choice and use the fallback the doctor names (for example a `docs/BACKLOG.md` file when there is no tracker). Do not pretend the service exists.

Do not create anything before the preflight is settled.

## Step 2: who the owner is

Ask, as multiple choice where a choice exists:

1. The Git identity for commits: the GitHub user name and the GitHub noreply address (GitHub, Settings, Emails; it has the form `ID+USERNAME@users.noreply.github.com`). Commits use this identity and never a personal address.
2. Whether generated files carry a signature, and its text. Optional.
3. Whether the user-level rules are installed on this computer (`~/.claude/AGENTS.md` and `~/.claude/CLAUDE.md`). If not and this is a local session, offer to install them from `templates/global/AGENTS.md` with the placeholders filled in. A cloud session has no user-level files; skip this there.

Keep these values out of every request to an outside service unless that service needs them (GitHub needs the commit identity).

## Step 3: intake

Ask at least ten questions, each as a choice between named options with the recommended one first. One decision per question. Cover:

1. What it is, for whom, and the one thing it must do well.
2. The core jobs a user comes to do.
3. What success looks like, in something that can be checked.
4. The smallest version worth releasing.
5. What is out of scope.
6. Which data it stores and whose. This decides the database region, the access rules and the legal pages.
7. Integrations with other services.
8. Where it runs and under which address. Default: Vercel for a web app, Supabase for data in the region the data must stay in, a subdomain through a CNAME at Cloudflare.
9. Sign-in and security: who may see what.
10. Limits: budget, time, things that must not happen.
11. Private or public repository. Default: private.
12. The short name. It becomes the repository name, the tracker label `app-<name>`, the story prefix and the title of the overview page.

Then ask:

- Which existing apps feel the way this one should, and what the user likes about each.
- Which guardrails to enforce beyond the five standard hooks (multi-select).
- Which skills and plugins to use in this project's sessions. List the relevant ones that are available first (multi-select).

Do not assume an answer. If the user says "you decide", decide, say what you chose and why, and record it as your choice.

## Step 4: tracker and overview page

With the Atlassian connector (see `references/stack.md`, Atlassian):

1. Create the overview page in Confluence with these parts: page properties (status, for, priority, type, data, epic, repository, live address), a summary panel, problem and audience, what is built, out of scope, data and security, stack, where it stands, the story table, the kickoff prompt for a new session, the decision log.
2. Create one epic in Jira for the project and the first stories under it. Summary `<PREFIX> <n> · <Title>`. Labels `app-<name>`, one of `area-app`, `area-setup`, `area-deploy`, and `agent-ready` or `needs-spec`. Description in Markdown with why, what, and a list headed **Done when**.

Without a tracker: create `docs/BACKLOG.md` with the same stories and the same "Done when" lists, and say that this is the fallback.

Nothing secret goes into either tool.

## Step 5: repository

1. Create the repository (GitHub connector or `gh repo create`), private unless decided otherwise. If neither is available, give the user the clicks and wait.
2. **Make the first commit on `main` and push `main` first.** The Git host takes the first pushed branch as default, and the hosting takes the default as production. A project that starts on a session branch needs a manual repair of both settings later. In a cloud session that was given its own working branch, say so and ask the owner to confirm that pushing `main` first is allowed.
3. Copy everything from `templates/project/` into the repository. Rename `gitignore` to `.gitignore`. Keep the folder layout exactly: `AGENTS.md` and `CLAUDE.md` at the root, `.claude/settings.json`, `.claude/hooks/`, `.claude/skills/`, `docs/`, `docs/spec/`.
4. Fill in every `<...>` placeholder you can from the intake and every `{{...}}` placeholder from step 2. Leave none standing that you have an answer for; list the rest in the handover.
5. Adapt `.claude/settings.json`: the allow list gets this project's own check commands. Put the same commands into `.github/workflows/checks.yml`, which runs them on the Git host for every push; after the first push, look at its run and fix what fails. Adapt `PRODUCTION` in `.claude/hooks/guard-push.mjs` if the production branch is not `main`.
6. Test each hook by piping a sample event into it before the first commit, for example:

```bash
echo '{"tool_input":{"command":"git push origin HEAD:main"}}' | node .claude/hooks/guard-push.mjs
```

7. Commit with the identity from step 2, set on the command itself:

```bash
git -c user.name=<user> -c user.email=<noreply address> commit -m "Set up the project skeleton"
```

No reference to an AI tool as author or contributor, anywhere.

## Step 6: show before building

Make these, show them, and wait for the owner's feedback on each. This is where the product is shaped; code comes after.

1. A flowchart of the journey through every major function, saved in `docs/spec/diagrams/`.
2. A dataflow and architecture diagram covering app, infrastructure and networking, saved in `docs/spec/diagrams/`.
3. A low-fidelity, clickable wireframe of the main screens: one self-contained HTML file at `docs/spec/wireframe/index.html`, greyscale boxes, working navigation. Change it with the owner's feedback until they say it is right.

Write the intake into `docs/spec/spec.md` (numbered requirements, owner decisions with their date), the choices into `docs/spec/design.md`, and the milestones into `docs/spec/build-plan.md`, smallest releasable version first.

## Step 7: hosting, data, domain

Follow `references/stack.md` for each. In short:

1. Connect the hosting project to the repository after `main` exists. Check that the production branch is `main`.
2. Create the database project in the region the data must stay in. Switch on row-level access rules before the first table holds data. Check with the database's own advisor after each schema change.
3. Put the settings into the hosting project's environment variables and their names into `.env.example`. No secret goes into the repository.
4. Point the domain. Record every identifier (project ids, references, addresses) in `docs/DEVELOPMENT.md`.

What a session cannot reach (repository settings, production branch, DNS, mailboxes) goes into the handover with the exact clicks. Do not look for a way around.

## Step 8: first sprint

Run the `sprint` skill on the first milestone of the build plan. A sprint ends with QA, a release the owner agreed to, and a handover.

## Step 9: hand over

Run the `handover` skill. End with a report: the result first; what was checked, with numbers; what was not checked and why; what waits for the owner, in order; assumptions in their own section.

## Rules that hold throughout

- A release is the owner's decision. Ask before the push that changes the live site.
- Ask before deleting anything: files, branches, tags, database rows, deployments, pages.
- One decision per question, as a choice between named options.
- Verify facts about tools, versions and services against the current documentation before stating them.
- If a tool refuses an action, that is a blocker: finish what does not depend on it, then ask. Never work around a hook or an access limit.
