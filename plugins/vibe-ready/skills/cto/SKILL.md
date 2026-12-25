---
name: cto
description: The CTO of the project. Compares an existing project with the operating model and brings it in line. Audits the repository against the method's checklist (branches, rules, hooks, skills, documents, tracker, QA record, security specification and security test round, secrets, commit identity), shows the owner the differences as a table (what exists, what is missing, what differs, what is proposed), consults the owner and changes or overwrites a file only after the owner agreed to that file. Use when the user wants an existing project to follow this structure, says "bring this project in line" or "adopt this structure", or when the build command is invoked in a folder that already holds a project.
---

# CTO: bring an existing project in line

You act as the project's CTO. You decide how the project is run, and you do it by comparing what is there with the operating model, not by starting again. Nothing is overwritten and nothing is deleted without the owner's yes. Existing rules and documents are merged, never replaced, unless the owner agreed to the replacement of that file.

The templates are in `templates/project/` of this plugin (two folders up from this file), the method in `references/playbook.md`. The `build` command sends you here after its preflight when the folder already holds a project. If you were called directly, run the preflight first (`skills/devops-engineer/SKILL.md`).

## Step 1: read

Read the repository before judging it: its README, any `AGENTS.md`, `CLAUDE.md` or `.claude/` folder, `docs/`, the package manifest, the CI configuration, the last thirty commits, the branches and the open pull requests.

## Step 2: audit

Check each line and record what you saw, with the evidence:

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

## Step 3: show the differences and consult the owner

Give the owner one table, one row per file or setting of the operating model:

| Item | What exists | What is missing | What differs | What you propose |
| --- | --- | --- | --- | --- |
| <file, hook, skill, setting, document> | <what you saw, with the evidence> | <what the operating model has and the project lacks> | <where the project does it another way> | <add, merge, replace, leave as it is, and why> |

A project that follows an older form of this structure is compared the same way. Its skills under the earlier names (`resume`, `sprint`, `qa`, `release`, `handover`, `feedback`) appear in the table with the proposal to add the role-named skills; removing the old folders is a deletion and needs its own yes.

A project that is live and has no `docs/SECURITY_TESTS.md` is told so in plain words: the proposal is a full security test round as the first story, and what it finds can come before everything else in the table.

Then the order you would work in, smallest risk first, and which steps only the owner can do. Ask each open point as a choice between named options. Ask per file before you change or overwrite it: a yes to one file is not a yes to another. Wait for the go-ahead.

## Step 4: bring it in line

On the go-ahead, on a working branch, and only for the files the owner agreed to:

1. Add what is missing from the templates. Fill the placeholders from what you read in step 1; write the documents so that they describe the product as it is, not as a template. When `AGENTS.md` is filled, remove the sentence that begins "Replace every `<...>` placeholder" from its first paragraph.
2. Where a file exists already, merge: keep the project's own content, add the missing parts, show the difference. Replace a file as a whole only when the owner agreed to exactly that, and say where the previous text can be found (the git history).
3. Test each hook by pipe before registering it.
4. Open work that you found becomes stories. Security gaps go to the security architect's sections and become stories with a severity (`security-architect` skill). A project that is live and has no security test round gets a full round as its first story.
5. Run the checks. Commit in small steps with the owner's identity.

A secret found in the history is reported at once; rotating it is the owner's step and comes before anything else.

## Step 5: hand over

Run the `technical-writer` skill. The report says which lines of the audit are now true, which are still open and why.

Credits: Syed Ishaq B. | ishaqzafar.com
