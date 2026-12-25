# <Project>: handover

Where the project stands, what is next and what waits for the owner. **Read this first in a new session, and bring it up to date before the session ends.** It is a snapshot; the lasting descriptions are in `spec/spec.md`, `spec/design.md`, `DEVELOPMENT.md`, `QA.md`, `PERFORMANCE.md`, `SECURITY.md`, `SECURITY_TESTS.md`, `PRIVACY_AUDIT.md`, `LAUNCH.md` and `PROCESS.md`.

Last updated: <date>, <which session>.

## 1. State

| | |
| --- | --- |
| Live site | <address and version, or "not released yet"> |
| Branches | `main` is default and production. <Working branches and what each is for.> |
| Checks | <Which checks pass, with numbers. Which QA round was the last. What was not checked.> |
| Database | <Which migrations are on the live project, and which wait for a release. Or "no database".> |
| Open work | <Tracker project and epic. What is done, what is in progress.> |
| Security | <Date, kind (full or short) and commit of the last security test round. Open findings with their severity, or "none open". What the round did not cover. Recurring checks that are overdue.> |
| Release approval | <"The owner is asked before every release." Or: the standing approval in `.claude/release-approval.json`, when it ends, and the releases that went out under it.> |

## 2. What the last sessions did

- <One line per thing that changed, newest first. Name the story, the version and the commit of a release.>
- <What was done outside this repository: a setting, a page, another repository.>

## 3. Waiting for the owner

In order of use. What holds a release or a security gate up comes first.

| # | What | Where | Story |
| --- | --- | --- | --- |
| 1 | <Decision, click or check that only the owner can do, with the exact steps, and what it holds up.> | <Where> | <Key> |

## 4. Next for a session

Stories that need no decision and can be started at once:

| Story | Why first |
| --- | --- |
| <Key, title> | <Reason> |

Stories that start with a specification or a decision: <keys>.

## 5. Things a new session trips over

- <A trap that cost time, and the way around it. Remove an entry when it no longer applies.>

These hold in every project of this kind. Keep the ones that apply here, and make each concrete:

- **A note is not evidence.** A setting that somebody wrote down is not a setting somebody saw. What the product says about itself is looked at in a browser on the live address: <command>.
- **A stale server gives wrong results.** After a build, a server that is still running serves the old files. Stop it, start it again, and wait until it answers.
- **Checking the live site.** The browser checks go to <the local address> unless <variable> names another. Stop the local server first, so that a wrong variable shows as a failure and not as a pass.
- **What a cloud session cannot do.** Push tags, delete branches, change repository settings, change anything at <services without a connector>. Do not try a way around; write it into section 3.
- **The release guard.** A push to `main` stops and asks, unless `.claude/release-approval.json` holds an approval by the owner that has not ended. A session never writes or extends that file on its own.
- **The database is changed by migration files.** Write the file, prove it on a test database, read it, and only then apply it to the live project.
- **Agents and permission prompts.** A sub-agent's calls to the database or hosting tools can wait a long time for the owner's click. Give agents work that needs no such tool, and make those calls from the lead session.

## 6. Keeping this file

Rewrite it, do not append to it. A reader needs the state now, and the history is in git and in the tracker.
