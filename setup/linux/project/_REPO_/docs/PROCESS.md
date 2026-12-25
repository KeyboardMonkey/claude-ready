# <Project>: how the work is done

The rules are in `AGENTS.md`. This file gives the reasons and the detail. Change it when the way of working changes.

## 1. Principles

1. **The repository is the memory.** A session's conversation is gone when the session ends. What a later session needs is written into the repository or the tracker, in the same piece of work that made it true.
2. **Local and remote hold the same thing.** Commit and push when a step is finished and before a session ends.
3. **Anyone with the owner's accounts can continue from a new computer.** Nothing that is needed lives on one machine only.
4. **The tracker says what is open, the repository says what is true.**
5. **A release is the owner's decision.** Everything up to the release is prepared without asking. The push that changes the live site is agreed first.
6. **Say what was checked and what was not.** A passing script proves what it tests and nothing else.
7. **Nothing is deleted without asking.**
8. **A rule that a program can check becomes a hook or a test.**

## 2. The documents

| Document | Question it answers | Changed when |
| --- | --- | --- |
| `AGENTS.md`, `CLAUDE.md` | Which rules does a session follow here? | A rule is added or a check is automated. |
| `docs/HANDOVER.md` | Where does the project stand right now, what is next, what waits for the owner? | At the end of every session that changed something. |
| `docs/spec/spec.md` | What must the product do, for whom, and what is out of scope? | A requirement or an owner decision changes. |
| `docs/spec/design.md` | How is it built, and why this way? | The structure or a design decision changes. |
| `docs/spec/build-plan.md` | In which order is it built? | A milestone is reached or the plan changes. |
| `docs/DEVELOPMENT.md` | How do I set it up, check it, release it; where is everything hosted? | A command, a branch rule or an identifier changes. |
| `docs/QA.md` | What does a release have to pass, and what did each round find? | The plan changes, and after every QA round. |
| `docs/PERFORMANCE.md` | How is loading time measured, which budgets does a release keep, and what did each piece of speed work find? | At the first release, when a change touches what pages load, and after every release that was measured. |
| `docs/SECURITY.md` | Which security controls does the product have, what did the owner decide, and how is each control proven? | At specification and design time, and when a control, a decision or a status changes. |
| `docs/SECURITY_TESTS.md` | How is a security test round done here, under which rules is the product attacked before it goes live, and what did each round find? | The rules or the test plan change, and after every security test round. |
| `docs/security/entry-points.json` | Which ways lead into the server side, who may use each, and where is that checked? | In the commit that adds or removes an entry point. |
| `docs/security/last-round.json` | What did the last security test round end with, in a form a program can read? | At the end of every security test round. |
| `docs/PRIVACY_AUDIT.md` | Where does the product store or send something, why and for how long, and which sentence of the privacy notice has to match? | In the commit that makes the product store or send something new, before the first public release, and after every browser run on the live address. |
| `docs/LAUNCH.md` | What had to be settled before the product went public, and what was decided for each of the eleven points? | Before the first public release, and when data, third parties, sign-in, price or tracking change. |
| `docs/PROCESS.md` (this file) | How is the work done? | The way of working changes. |
| The tracker: <project, epic> | What is open, in which order, and when is each item done? | Work is found, started, finished. |
| The overview page: <tool, title> | The overview for a reader outside the repository: status, story table, decision log. | After every release and every decision. |

## 3. A sprint

A sprint is one coherent piece of work that ends with a release. The project manager (`/project-manager`) runs it and calls the other roles at their step. Security is part of every step, and it has a step of its own before the release: the column "Security" says what the security architect (`/security-architect`) adds.

| Step | What happens | Security | Who | Written down in |
| --- | --- | --- | --- | --- |
| 1. Plan | Pick stories. Each has a "Done when" list. | Open findings are stories with a severity; critical and high ones come first. A story that touches identity, data, admin functions, a new outside service or a new entry point gets the label `security`. The security test round of the release is a story of its own. | Project manager | Tracker |
| 2. Specify | Add or change the numbered requirement. Mark the owner's decisions. | Threat model, data classification, sign-in and roles, what must never happen. The controls that apply are chosen, and the extended ones are put to the owner. | Project manager, security architect | `docs/spec/spec.md`, `docs/SECURITY.md` |
| 3. Design | Say how it will be built and what it touches, before building. For something visible: a wireframe or a prototype the owner has seen. | Trust boundaries, secrets, row level security, least privilege, third parties, headers, rate limits. Each control names where it is built. | Project manager, security architect | `docs/spec/design.md`, `docs/SECURITY.md` |
| 4. Build plan | Steps that can each be checked, and how. | A test for each control, each policy and each entry point is in the plan. | Project manager | The story, `docs/spec/build-plan.md` |
| 5. Build | Small commits on the working branch. Tests are written with the change. | Input validated at the boundary, parameterised queries, no secret in client code, dependency audit. A change with the label `security` is read as a full diff by a reader with fresh context. | Project manager, security architect | Git |
| 6. Check | The QA plan, in full for a release. Findings are fixed or become stories. | The automated security set, area H. | QA analyst (`/qa-analyst`), security architect | `docs/QA.md`; `docs/PERFORMANCE.md` when the change touches what pages load |
| 7. Security test | The dedicated security test round on the commit that passed QA. The testers did not write the code, a confirmer tries to refute each finding before it is fixed, and someone else fixes. | A full round before the first go-live and when the change touches sign-in, data, admin functions, a new entry point, headers, the proxy or a new outside service. A short round otherwise. | Security architect, who leads it and does not fix its findings | `docs/SECURITY_TESTS.md`, `docs/security/last-round.json` |
| 8. Release | With the owner's agreement: bring `main` forward, check the deployment, check the live site. | The gate: a round recorded for the commit that is released, no open finding of severity critical or high, no control without a result. | Release manager (`/release-manager`) | `docs/DEVELOPMENT.md`, releases table |
| 9. Hand over | Handover, stories, overview page. | Findings and what was not tested are in the handover. | Technical writer (`/technical-writer`) | `docs/HANDOVER.md`, tracker |

A session starts with the engineering manager (`/engineering-manager`), who says where the project stands and what is next.

Before the first public release the release manager also reads the launch checklist in `docs/LAUNCH.md`. Each of its eleven points has a verdict: "applies" with what settles it, or "does not apply" with the reason. A point that does not apply is not built. The facts behind the verdicts are in `docs/PRIVACY_AUDIT.md`, which changes in the same piece of work as anything the product stores or sends, and whose statements are checked against the running site after every release.

**Done means:** the checks pass; what is visible was looked at; the security test round is recorded for the commit that was released, and its gate passed; the specification, the design and the security specification describe the product as it now is; the work is committed and pushed; story, handover and overview page are current; the report says what was checked and what was not.

## 4. Feedback

Feedback from the owner or a user is taken in by the product manager (`/product-manager`), the same way every time:

1. Write it down as it was given, with the screenshot or the address that shows it.
2. Reproduce it. An address that shows the exact case goes into the story.
3. Decide with the owner whether it is a defect (fix now), a change (specify first) or an idea (backlog).
4. It becomes a story with "Done when" and a priority. A defect also gets a test that fails without the fix.

## 5. Hooks

| Hook | Event | What it does |
| --- | --- | --- |
| `session-start.mjs` | SessionStart | Installs dependencies in a cloud session when the lockfile changed; prints where the project stands. |
| `guard-push.mjs` | PreToolUse, Bash | A push to a production branch asks the owner first. A dated approval in `.claude/release-approval.json` lifts this until it expires. When `docs/SECURITY_TESTS.md` holds no security test round for the commit that is pushed, the question says so, and the approval does not lift it. |
| `block-attribution.mjs` | PreToolUse, Bash | Blocks AI attribution in commits, pull requests, issues and releases. |
| `check-text.mjs` | PostToolUse, Write and Edit | Reports a house-style violation in the file that was just written. |
| `stop-check.mjs` | Stop | Says once when work is uncommitted or unpushed at the end of a turn. |

A hook is tested by piping a sample event into it before it is registered, and it is never registered and bypassed in one step.

On the Git host, `.github/workflows/checks.yml` runs the check commands and the dependency audit for every push and every pull request. It is the same idea as a hook: a rule a program can check.

## 6. Continuing from a new computer

The test for all of the above: on a computer that has never seen the project, install Claude Code, sign in with the owner's account and open the repository. The session reads `AGENTS.md`, the hook prints the state, the handover says what is next, the connectors give access to tracker, hosting and database. If a step needs something that is in none of these, the documentation has a defect, and it is fixed there.
