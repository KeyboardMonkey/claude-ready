---
name: adopt
description: Bring an existing repository into the claude-ready structure. Audits it against the method's checklist (branches, rules, hooks, documents, tracker, QA record, secrets, commit identity), lists what is missing or different, proposes an order and waits for the go-ahead before changing anything. Use when the user wants an existing project to follow this structure.
---

# Adopt: bring an existing project into line

Nothing is overwritten and nothing is deleted without the owner's yes. Existing rules and documents are merged, never replaced.

The templates are in `templates/project/` of this plugin (two folders up from this file), the method in `references/playbook.md`.

## Step 1: read

Read the repository before judging it: its README, any `AGENTS.md`, `CLAUDE.md` or `.claude/` folder, `docs/`, the package manifest, the CI configuration, the last thirty commits, the branches and the open pull requests.

## Step 2: audit

Check each line and record what you saw, with the evidence:

- [ ] Default branch and production branch are `main`; no branch without a purpose
- [ ] `AGENTS.md` and `CLAUDE.md` at the root, current, with the working agreement and the hooks table
- [ ] The five hooks exist, are registered in `.claude/settings.json` and answer a piped sample event
- [ ] The documents exist and describe the product as it is today: `docs/HANDOVER.md`, `docs/PROCESS.md`, `docs/DEVELOPMENT.md`, `docs/QA.md`, `docs/spec/spec.md`, `docs/spec/design.md`, `docs/spec/build-plan.md`
- [ ] A new session could continue from `docs/HANDOVER.md` alone
- [ ] Every open piece of work is a story with a "Done when" list
- [ ] An overview page names the live version and what was and was not checked
- [ ] A QA plan exists and has at least one recorded round
- [ ] The check commands (lint, test, type check, build) exist and pass, locally and in a workflow on every push
- [ ] No secret in the repository or its history; `.env.example` lists the names
- [ ] Commits carry the owner's identity with a noreply address and no tool attribution
- [ ] Identifiers of hosting, database, domain and tracker are recorded in `docs/DEVELOPMENT.md`

## Step 3: report and wait

Give the owner one table: line, state, evidence, what you propose. Then the order you would work in, smallest risk first, and which steps only the owner can do. Wait for the go-ahead. Ask each open point as a choice between named options.

## Step 4: bring it into line

On the go-ahead, on a working branch:

1. Add what is missing from the templates. Fill the placeholders from what you read in step 1; write the documents so that they describe the product as it is, not as a template. When `AGENTS.md` is filled, remove the sentence that begins "Replace every `<...>` placeholder" from its first paragraph.
2. Where a file exists already, merge: keep the project's own content, add the missing parts, show the difference.
3. Test each hook by pipe before registering it.
4. Open work that you found becomes stories.
5. Run the checks. Commit in small steps with the owner's identity.

A secret found in the history is reported at once; rotating it is the owner's step and comes before anything else.

## Step 5: hand over

Run the `handover` skill. The report says which lines of the audit are now true, which are still open and why.
