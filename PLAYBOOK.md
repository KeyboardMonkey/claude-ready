# Project playbook

How a project of mine is started, structured, built, checked, shipped and handed over when the work is done with Claude Code. One file, written to be read by Claude at the start of a new project, or to bring an existing project into the same shape.

It was written from the Vorfahrt project in December 2026 and holds what worked there, including the mistakes. Where it gives a file, a command or a setting, that is the default; a project may differ when it says why in its own `CLAUDE.md`.

## 0. How to use this file

**Starting a new project.** Give Claude this file and say:

```
Read PLAYBOOK.md. Set up a new project "<name>": <one sentence on what it is and for whom>.
Follow section 3 step by step. Ask me the questions of step 1 one at a time before creating anything.
```

**Bringing an existing project into line.** Open a session in that repository, attach this file and say:

```
Read PLAYBOOK.md. Audit this repository against the checklist in section 15.2.
List what is missing or different, propose the order, and wait for my go-ahead before changing anything.
```

**During a project.** The project's own `CLAUDE.md` and `docs/PROCESS.md` are the working rules. This file is where they came from.

**Where this file lives.** In one place outside the projects, best in a small repository of its own so that it has a history. A project does not carry a copy: what applies there is written into its own `CLAUDE.md`, `docs/PROCESS.md` and `docs/QA.md` when it is set up, and a second copy would only drift. When a practice changes for good, change it here; a project picks the change up the next time it is audited against section 15.2.

Words used: the **owner** is the person the project belongs to. A **session** is one run of Claude Code, in the cloud or on a computer. A **sprint** is one coherent piece of work that ends with a release.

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
| Decisions | Makes them. Each is recorded as "Owner decision" in the specification and in the decision log. | Prepares them: options, a recommendation, the consequences. Asks one question at a time, as a choice between named options. |
| Building | Reviews what matters to them. | Plans, builds, tests, documents, commits, pushes to the working branch. |
| Releasing | Agrees to each release. | Prepares it, asks, pushes, checks the deployment and the live site. |
| Deleting | Agrees to each deletion, or does it. | Asks first. Reports at once if something was removed or overwritten by mistake. |
| What only the owner can reach | Repository settings, default branch, tags and branch deletion on GitHub; production branch on the hosting; devices; mailboxes; legal texts. | Writes the exact clicks into the handover and the story. Does not look for a way around. |
| What only a person can judge | Speed on a real device, a real screen reader, professional sign-off of content. | Says so in the QA record and opens a story for it. |

## 3. Starting a project

### Step 1: clarify, before anything is created

Ask the owner, one question at a time:

1. What is it, for whom, and what is the one thing it must do well?
2. What is out of scope?
3. Which data does it store, and whose? (Decides region, access rules and legal pages.)
4. Private or public repository? (Default: private.)
5. Where does it run, and under which address? (Default: Vercel for a web app, Supabase in an EU region for data, a subdomain of the owner's domain through a CNAME at Cloudflare.)
6. The short name: used for the repository, the Jira label `app-<name>`, the story prefix and the Confluence page.

### Step 2: the idea page in Confluence

Space AI, under "Project Ideas", one page per project. It is the overview for a reader outside the repository.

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

When the project goes live, add a row to the page "Live Apps" in the same space.

### Step 3: the epic and the first stories in Jira

Project VB. One epic per project. Stories under it:

- Summary: `<PREFIX> <n> · <Title>`, numbered in the order they were found.
- Labels: `app-<name>`, one of `area-app`, `area-setup`, `area-deploy`, and `agent-ready` or `needs-spec` where it applies.
- Description in Markdown: why, what, and a list headed **Done when**. A story without that list is not ready.
- `needs-spec` means the owner has to decide or describe something first. `agent-ready` means a session can start at once.

### Step 4: the repository

1. Create it on GitHub, private unless decided otherwise.
2. **Make the first commit on `main` and push `main` first.** GitHub takes the first pushed branch as default, and the hosting takes the default as production when no `main` exists. Vorfahrt started on a session branch and needed a manual repair of both settings later.
3. Set the commit identity for the project (section 9).
4. Add the skeleton of section 4 in that first commit: `CLAUDE.md`, `.claude/settings.json`, the hooks, the documents with their headings, `.gitignore`, `.env.example`.

### Step 5: hosting and data

1. Connect the hosting project to the repository after `main` exists. Check that the production branch is `main`.
2. Create the database project in an EU region. Switch on row-level access rules before the first table holds data.
3. Put the settings into the hosting project's environment variables and their names into `.env.example`. No secret goes into the repository.
4. Point the domain. Record every identifier (project ids, references, addresses) in `docs/DEVELOPMENT.md`. Identifiers are names; they are not secrets.

### Step 6: the first sprint

Write the specification and the design for the smallest version worth releasing, then follow section 8.

## 4. What a repository contains

```
<project>/
├── CLAUDE.md               the rules a session follows here; read at every session start
├── AGENTS.md               only if a tool writes it or another coding agent is used; imported by CLAUDE.md
├── README.md               what it is and how to run it, for a person
├── .env.example            names of the settings, without values
├── .gitignore              includes .env*, the output folder of the browser checks, .claude/settings.local.json
├── .claude/
│   ├── settings.json       permissions, hooks, attribution switched off (shared, committed)
│   └── hooks/              the checks that run by themselves
├── docs/
│   ├── HANDOVER.md         where it stands, what is next, what waits for the owner; read first
│   ├── PROCESS.md          how the work is done in this project
│   ├── SPEC.md             what it must do, for whom, what is out of scope; numbered requirements
│   ├── DESIGN.md           how it is built and why; testing table; known simplifications
│   ├── DEVELOPMENT.md      setup, commands, branches and releases, hosting identifiers, releases table
│   ├── QA.md               what a release has to pass; the record of every round
│   └── <content records>   for apps with content: its sources, its reviews, its bank (section 10.4)
├── scripts/                helpers that are run by hand; each folder with a README
│   ├── visual/             browser checks: screenshots and flows
│   └── qa/                 release checks
├── src/                    the code, with tests beside it
└── <database migrations>
```

Not in the repository, on purpose: `.env.local`, personal Claude settings (`.claude/settings.local.json`), screenshots, conversation history, access to hosting, database and tracker (those are connectors of the owner's Claude account).

### Where CLAUDE.md and AGENTS.md live

Both at the root of the repository.

- Claude Code accepts a project's instructions as `./CLAUDE.md` or as `./.claude/CLAUDE.md` and prefers neither. The root is chosen here because the file is then the first thing a person sees, because it is where every other tool and reader expects project instructions, and because `.claude/` then holds only machine configuration.
- `AGENTS.md` is the shared convention of other coding agents and belongs at the root by that convention. Some tools write it there themselves (Next.js does). Claude Code reads it natively only when no `CLAUDE.md` exists, so `CLAUDE.md` imports it with a line `@AGENTS.md`. That works in every version.
- Keep one copy of each. Do not also add `.claude/CLAUDE.md`.
- When `CLAUDE.md` grows past what is read comfortably, move topic rules into `.claude/rules/*.md`. Personal notes for one computer go into `CLAUDE.local.md`, which stays out of git.

Source: Claude Code documentation, page on memory and project instructions, https://code.claude.com/docs/en/memory, read on 6 December 2026. The AGENTS.md convention: https://agents.md.

## 5. What CLAUDE.md says

Short, because it is read into every session. In this order:

1. **Read first**: `docs/HANDOVER.md`, then `docs/DEVELOPMENT.md`; one line on what each other document is for.
2. **First steps in a new session**: what the session-start hook does; where the open work is (Jira project, epic, Confluence page) and which connector it needs.
3. **Working agreement**: the six points of section 7.3.
4. **Rules of this repository**: commit identity with the exact command, no reference to an AI tool as author, no em dashes, ask before deleting, ask before releasing, where the owner's signature lives, how foreign terms are glossed.
5. **Hooks**: a table of what each does, and the sentence "Do not work around a hook. If one is wrong, fix the hook and say so."
6. **Before calling something done**: the check commands, and what applies to visible changes and to content changes.
7. **Where things are**: a table of paths.

Everything longer than a rule and its one-line reason belongs in `docs/PROCESS.md`.

## 6. Settings and hooks

`.claude/settings.json` holds three things:

- **Attribution off**: `"attribution": { "commit": "", "pr": "", "sessionUrl": false }`.
- **Permissions**: an allow list of the commands a session runs all the time and that change nothing outside the folder (install, lint, test, typecheck, build, the check scripts, `git status`, `git diff`, `git log`).
- **Hooks**: registered by event.

The four hooks every project gets:

| Hook | Event | What it does |
|---|---|---|
| `session-start.sh` | SessionStart | In a cloud session installs the dependencies, and only when the lockfile changed since the last install. Everywhere: prints branch, last commit and open changes, and points to the handover. |
| `guard-push.mjs` | PreToolUse on Bash | A push to the production branch answers "ask", so the owner decides. |
| `check-text.mjs` | PostToolUse on Write and Edit | Reports a house-style violation in the file that was just written, with line numbers. In Vorfahrt: an em dash. |
| `stop-check.mjs` | Stop | Says once when work is uncommitted or unpushed at the end of a turn. |

How a hook is made:

1. Write it as a small script that reads the event as JSON on standard input and prints its answer as JSON. Start it with a comment that says what it is for.
2. **Test it before registering it**, by piping a sample event into it:
   `echo '{"tool_input":{"command":"git push origin HEAD:main"}}' | node .claude/hooks/guard-push.mjs`
3. Register it in `.claude/settings.json` and check the file with `jq`.
4. Prove once that it fires in a running session.
5. List it in `CLAUDE.md` and in `docs/PROCESS.md`, in the same commit.

A hook is never registered and bypassed in one step. When a guard would stop the very action that is about to happen, the right move is to ask the owner.

## 7. The handshakes

A handshake is the fixed exchange at a point where work changes hands. There are four.

### 7.1 Start of a session

1. The session-start hook prints branch, last commit and open changes.
2. Read `CLAUDE.md`, then `docs/HANDOVER.md`.
3. Compare with reality: is the working tree clean, does the local branch match GitHub, is the live version the one the handover names?
4. Check that the connectors the work needs are there (tracker, hosting, database). If one is missing, say so before starting.
5. Read the story that is to be worked on and its "Done when" list.
6. Tell the owner in a few lines: where the project stands, what will be done, how it will be checked. Then start.

### 7.2 Blockers and questions

- **A blocker** (access denied, a tool fails, a rule forbids the next step, the path is unclear): stop, state it, give two or three options with a recommendation, wait. No silent change of plan, no workaround.
- **A question**: one at a time, as a choice between named options with the consequences of each, the recommended one first.
- **A refusal by the permission system** counts as a blocker. Finish what does not depend on it, then ask.

### 7.3 The working agreement during a session

1. Local and GitHub stay the same.
2. Jira and Confluence stay current: found work becomes a story, a story is updated when it starts, changes or ends.
3. The project can be picked up from a new computer at any time.
4. Every sprint follows the same path (section 8), and the documents, rules and hooks are kept up to date as part of the work. A change is finished when they describe it.
5. The handover is rewritten at the end of every session that changed something.
6. Rules and hooks evolve together.

### 7.4 End of a session

1. The checks pass.
2. Everything is committed and pushed. Working branch always; `main` only with the owner's agreement.
3. Stories are updated; finished ones are closed with what was done and how it was verified.
4. The Confluence page has the new status if something was released or decided.
5. `docs/HANDOVER.md` is rewritten: state, what the session did, what waits for the owner in order of use, what is next, what a new session trips over.
6. The report to the owner (section 14).

### The test for all of it

On a computer that has never seen the project: install Claude Code, sign in with the owner's account, open the repository. The session reads `CLAUDE.md`, the hook prints the state, the handover says what is next, the connectors give access to tracker, hosting and database. If a step needs something that is in none of these, the documentation has a defect, and it is fixed there.

## 8. A sprint

| Step | What happens | Written down in |
|---|---|---|
| 1. Plan | Pick stories from the epic. Each has a "Done when" list. | Jira |
| 2. Specify | Add or change the numbered requirement. Mark the owner's decisions. | `docs/SPEC.md` |
| 3. Design | Say how it will be built and what it touches, before building. A paragraph is enough for a small change; none is skipped. | `docs/DESIGN.md` |
| 4. Development plan | Steps that can each be checked, and how. | The story |
| 5. Build | Small commits on the working branch. Tests are written with the change. | Git |
| 6. Check | The QA plan, in full for a release. Findings are fixed or become stories. | `docs/QA.md` |
| 7. Release | With the owner's agreement: bring `main` forward, check the deployment, check the live site. | `docs/DEVELOPMENT.md`, releases table |
| 8. Hand over | Handover, stories, Confluence page. | `docs/HANDOVER.md`, Jira, Confluence |

**Done means:** the checks pass; what is visible was looked at; the specification and the design describe the product as it now is; the work is committed and pushed; story, handover and Confluence page are current; the report says what was checked and what was not.

## 9. Rules for the code and the text

- **Commit identity.** Every commit is made as the owner's GitHub user with the address GitHub issues for it, set on the command itself so that no machine setting matters:
  `git -c user.name=<user> -c user.email=<id>+<user>@users.noreply.github.com commit`
- **No reference to an AI tool** as author or contributor: no trailers, no "generated with" lines, in commits, code, comments or pull requests.
- **No em dashes**, anywhere.
- **Foreign legal or technical terms** are glossed on first use, original first: Vorfahrt gewähren (give way).
- **The owner's signature** appears once per project, in the main file of what is delivered: a plain comment near the top and the base64 form behind the marker `sig:` further down. Not in other files, not in Markdown.
- **Small commits**, each passing the checks, each with a message that says what changed and why. One subject per commit.
- **Tests come with the change.** A bug gets a test that fails without the fix.
- **Read the current documentation** of a framework before writing against it. Versions move faster than memory; where a project has a note like `AGENTS.md` pointing to the guides of the installed version, follow it.
- **Reproducible by address.** Whatever the app can show, a link can show again: a topic and a seed, an id, a query parameter that forces a mode. Bug reports and checks then name the exact case.
- **Plain language** in documents and interface texts: full sentences, the thing named by its name, no filler.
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

Limits: tap targets at least 24 by 24 CSS pixels, text contrast at least 4.5:1, or 3:1 for large text (WCAG 2.2, criteria 2.5.8 and 1.4.3).

When: G and the tests on every commit; everything on every release; a fresh content read whenever the logic or a text template changes.

### 10.2 What the checks cannot tell

Every plan has this table: what is not covered, why, who can check it, and the story that tracks it. Typical rows: speed and heat on a real device, other browsers, screen reader output, anything that needs the owner's mailbox, professional sign-off of content.

### 10.3 A round

1. Run everything. Record the numbers: "140 of 140", never "all good".
2. For content: print a sample as plain text and give it to reviewers who have not seen the code's reasoning and who work each case out themselves. Two independent reviewers find more than one. **Check every finding against the code before changing anything**; reviewers are wrong too.
3. Fix what is confirmed. Each fix that can recur becomes a test, and the rule behind it is added to the plan's list of rules.
4. What stays open gets a story and a line in the record with the reason.
5. After the release, run the main checks again against the live site and record that too.

In Vorfahrt the first round found a wrong answer key in 9 of 234 questions that all automated tests had passed. Tests check what someone thought of; a read finds what nobody thought of.

### 10.4 A written record of generated content

When an app generates its content from rules, there is no list to review. Pin one: write the first N cases per topic as text into `docs/<something>-bank`, with everything a user sees and the expected answer, by a command (`npm run bank`). A test compares the files with what the code produces and fails when they differ. A change to a rule then arrives with a readable difference of every case it touched, and reading that difference is the review. The files are never edited by hand.

### 10.5 Checks that lie

Lessons that cost time:

- A check that hides the thing it measures reports zero. Make every check fail on purpose once.
- Pages a user visited earlier may stay in the page, hidden. Look for visible elements only.
- Content that arrives after the frame is not there at "load". Wait for the element that proves it.
- A restarted server needs a moment. Wait until it answers.
- A headless browser with software rendering says nothing about speed.

## 11. Branches, releases, deployment

- **`main` is the one long-lived branch**: default on GitHub, production on the hosting.
- **Work happens on a working branch**, short-lived, one per piece of work. A cloud session is given one. The hosting builds a preview for every push to it.
- **A release** is a fast-forward of `main` to a commit that passed the checks and the QA plan, with the owner's agreement. Then: check that the deployment is ready and comes from that commit, open the live site, run the main checks against it, add a row to the releases table (version, commit, what).
- **Rolling back** is promoting an earlier deployment on the hosting. The releases table says which commit is which version.
- **After the release** the working branch is removed, by the owner if the session cannot.
- **No other branch is kept.** A branch without a purpose is listed for the owner to delete.
- **Dependency updates** proposed by a bot are applied on the working branch, checked like any change, and released with the next release. The bot closes its own pull requests and removes its branches once the base has the versions; tell the owner beforehand, because that is a removal.
- **Tags** mark releases (`v1.0`). A cloud session cannot push them; the owner does, or a session on a computer.
- **What a cloud session cannot do**: push tags, delete branches, change repository settings, set the production branch on the hosting. These go into the handover with the exact clicks.
- **Next step for every project**: run the checks on every push in GitHub Actions and protect `main` so that it only accepts commits that passed.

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
- Every table that holds a person's data has row-level access rules from the start: a signed-in user reads and changes only their own rows. Check with the database's own advisor after each schema change.
- The app works without an account wherever that is possible. Data that can stay in the browser stays there.
- No tracking, no advertising, no third-party scripts without a decision by the owner.
- Before a site that collects personal data is announced publicly in Germany: Impressum (legal notice) and Datenschutzerklärung (privacy notice), and a mail provider of its own for sign-in mails.
- Third-party material (pictures, textures, catalogues) is used only with a licence that allows it, and its source is recorded in `docs/`.

## 14. How a session reports

- **While working**: one numbered log line per step, saying what was done or found, including which connector or skill was used.
- **At the end**: the result first; what was verified, with numbers; what was not verified and why; what waits for the owner, in order; assumptions in their own section at the bottom.
- **Facts about tools, versions and services** are checked against the current documentation and cited. A confidence level is given only where it adds something.
- **No softening and no selling.** If something failed, was refused or was skipped, that is said plainly, with the output.
- **If an approach is poor, say so** and propose a better one. If it is sound, say that and move on.

## 15. Checklists

### 15.1 New project

- [ ] The six questions of section 3, step 1, are answered
- [ ] Confluence idea page with page properties, kickoff prompt and decision log
- [ ] Jira epic and first stories with labels and "Done when"
- [ ] Repository created; first commit on `main`; `main` pushed first
- [ ] `CLAUDE.md` at the root with the seven parts of section 5
- [ ] `.claude/settings.json`: attribution off, allow list, four hooks registered; each hook tested by pipe
- [ ] `docs/` with HANDOVER, PROCESS, SPEC, DESIGN, DEVELOPMENT, QA
- [ ] `.gitignore` and `.env.example`
- [ ] Hosting connected after `main` existed; production branch is `main`
- [ ] Database in an EU region with row-level access rules
- [ ] Identifiers recorded in `docs/DEVELOPMENT.md`
- [ ] Row on the "Live Apps" page once it is live

### 15.2 Audit of an existing project

- [ ] Default branch and production branch are `main`; no branch without a purpose
- [ ] `CLAUDE.md` at the root, current, with the working agreement and the hooks table
- [ ] The four hooks exist, are registered and fire
- [ ] The six documents exist and describe the product as it is today
- [ ] A new session could continue from `docs/HANDOVER.md` alone
- [ ] Every open piece of work is a story with "Done when"
- [ ] The Confluence page names the live version and what was and was not checked
- [ ] A QA plan exists and has at least one recorded round
- [ ] No secret in the repository or its history
- [ ] Commits carry the owner's identity and no tool attribution

### 15.3 End of a session

- [ ] Checks pass
- [ ] Committed and pushed
- [ ] Stories updated or closed
- [ ] Confluence updated if something was released or decided
- [ ] `docs/HANDOVER.md` rewritten
- [ ] Report written, with what was not checked and the assumptions

### 15.4 Release

- [ ] The QA plan was run in full and the round is recorded
- [ ] The owner agreed to this release
- [ ] `main` brought forward
- [ ] Deployment ready and from the right commit
- [ ] Live site opened and checked
- [ ] Row in the releases table
- [ ] Stories closed, Confluence page updated, handover rewritten

## 16. What Vorfahrt taught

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
