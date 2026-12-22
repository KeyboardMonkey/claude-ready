---
name: release
description: Release to the live site the claude-ready way. Confirms that the checks and the QA round passed, asks the owner, brings the production branch forward, verifies the deployment and the live site, records the release and updates stories, overview page and handover. Use when work on a working branch is ready to go live, or when the user says "release", "deploy" or "ship".
---

# Release: bring main forward

A release is the owner's decision, every time. Everything before the push is prepared without asking.

## Before

- [ ] All check commands pass on the commit that is to be released (lint, tests, type check, build).
- [ ] The QA plan was run in full and the round is recorded in `docs/QA.md`.
- [ ] The working branch is pushed and its preview deployment is ready. Look at the preview.
- [ ] The specification and the design describe what is about to go live.

## Ask

Tell the owner in a few lines what goes live, what was checked with numbers, what was not checked, and how to roll back. Then ask, as the last paragraph of the message, whether to release. Proceed only on a yes.

A standing approval exists only when the owner gave one for a stated time, and it is written in `.claude/release-approval.json` with its end. It ends by itself. Commit the file with the handover; it holds no secret and ends by its date. Never write that file on your own initiative, and never register a guard and bypass it in one step. A release under a standing approval still passes every check and the QA plan, and it is listed at the top of the handover.

## Release

1. Fast-forward the production branch to the checked commit:

```bash
git push origin <working-branch>:main
```

2. Check on the hosting that the production deployment is ready and comes from that commit.
3. Open the live site. Run the main checks against it.
4. If something is wrong: roll back by promoting the previous deployment on the hosting, say so at once, and open a story.

## After

- [ ] A row in the releases table of `docs/DEVELOPMENT.md`: version, commit, date, what.
- [ ] Stories closed, each with a comment on what was done and how every line of "Done when" was shown.
- [ ] The overview page has the version, the date, what was checked and what was not.
- [ ] The handover is rewritten.
- [ ] Ask the owner whether the working branch may be removed and whether to set a release tag (`v<version>`). On a yes, do it; a session that cannot delete a branch or push a tag writes the exact clicks into the handover for the owner.
