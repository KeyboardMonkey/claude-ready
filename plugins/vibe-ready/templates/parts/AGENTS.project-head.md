# AGENTS.md

Project specifics first, the working rules after. Replace every `<...>` placeholder in the Project section and delete subsections that do not apply. The `AGENTS.md` closest to the file being edited wins; instructions in the chat override everything.

## Project

### Read first

1. `docs/HANDOVER.md`: where the project stands, what is next, what waits for the owner. Read it at the start of every session.
2. `docs/DEVELOPMENT.md`: setup, commands, branches and releases, identifiers of the hosting, database and tracker projects. Read it before the first change.
3. `docs/spec/spec.md` says what the product must do, `docs/spec/design.md` how it is built, `docs/QA.md` what a release has to pass, `docs/PERFORMANCE.md` how its speed is measured and which budgets a release keeps, `docs/SECURITY.md` which security controls it has, `docs/SECURITY_TESTS.md` how a security test round is done and what each found, `docs/PRIVACY_AUDIT.md` what the product stores and sends, `docs/LAUNCH.md` what was settled before the product went public, `docs/PROCESS.md` how the work is done and what each document is for.

### Overview

- <What this repository is, who uses it, where it runs or is deployed.>
- Open work: <tracker, project key, epic>. Overview page: <page title and space>.

### Working agreement

These hold in every session, without being asked. `docs/PROCESS.md` gives the reasons.

1. **Local and remote stay the same.** Commit and push when a step is finished and before ending a session. An unpushed commit in a cloud session is lost.
2. **The tracker and the overview page stay current.** Work that is found becomes a story. A story that is started, finished or changed is updated when that happens. After a release the overview page gets the new status and decisions.
3. **The project can be picked up from a new computer at any time.** Whatever a later session needs is in the repository or the tracker, written in the same piece of work that made it true.
4. **Every piece of work follows the same path:** plan, specification, design, build plan, build with tests, QA, security test, release, handover. A change is finished when the documents describe it.
5. **The handover is rewritten at the end of every session that changed something.**
6. **Rules and hooks evolve together.** A new rule goes into this file. If a program can check it, it also becomes a hook in `.claude/hooks`, registered in `.claude/settings.json` and listed in the hooks tables of `CLAUDE.md` and `docs/PROCESS.md`.

### Setup commands

- Install dependencies: `<command>`
- Start the dev server: `<command>`

### Before calling something done

- Lint: `<command>`
- Test: `<command>`
- Type check: `<command>`
- Build: `<command>`

Run all of them before every commit that is pushed. For anything visible, look at it in a browser. Before a release, run the plan in `docs/QA.md` and add the round to its record, then the security test round, recorded in `docs/SECURITY_TESTS.md` for the commit that is released. State plainly what was checked and what was not.

### Branches and releases

- `main` is the one long-lived branch: default on the Git host, production on the hosting. A push to `main` releases to the live site. Ask the owner before pushing there.
- Work happens on a short-lived working branch, which gets a preview deployment.
- Ask the owner before deleting anything: files, branches, tags, database rows, deployments, pages.

### Code style

- <Language version, formatter, naming conventions, patterns to prefer or avoid.>

### Security considerations

- No secret in the repository, in a hook, in a story or on a page. `.env.example` lists the names of the settings; the values live in the hosting project and in `.env.local`, which git ignores.
- Security is specified, built and tested, in that order. `docs/SECURITY.md` is written before the code and lists every control with its status. No release goes out without a dedicated security test round for its commit, by testers who did not write the code, recorded in `docs/SECURITY_TESTS.md`. An open finding of severity critical or high blocks the release.
- A change that touches sign-in, data, admin functions, a new entry point, a new outside service or a secret goes to the security architect (`/security-architect`) before it is built.
- <Data that must never leave the repo, auth or deployment gotchas.>

### Where things are

| Path | What |
| --- | --- |
| `src` | <The code, with tests beside it.> |
| `docs` | Handover, process, development notes, QA plan and record, speed, security specification, security test plan and record, privacy audit, launch checklist; `docs/spec` holds specification, design, build plan, diagrams and wireframe; `docs/security` holds the list of entry points and the result and reports of each security test round. |
| `scripts` | <Helpers that are run by hand; each folder with a README.> |
| `.claude` | Settings, hooks and skills for Claude Code. |

### Do not touch

- <Generated files, vendored code, deployment config, anything an agent must leave alone.>

---

# Working rules
