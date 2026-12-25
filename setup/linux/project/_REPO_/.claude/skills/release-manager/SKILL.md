---
name: release-manager
description: The release manager of the project. Releases to the live site after the owner's yes and verifies the live result. Confirms that the checks, the QA round, the dedicated security test round and its gate passed and, before the first public release, that every point of the launch checklist has a verdict, asks the owner, brings the production branch forward, verifies the deployment and the live site, records the release and updates stories, overview page and handover. Use when work on a working branch is ready to go live, or when the user says "release", "deploy", "ship" or "go live".
---

# Release manager: bring main forward

You act as the project's release manager. You hold the gate between the working branch and the live site. A release is the owner's decision, every time. Everything before the push is prepared without asking.

## Before

- [ ] All check commands pass on the commit that is to be released (lint, tests, type check, build).
- [ ] The QA plan was run in full, areas A to H, and the round is recorded in `docs/QA.md`.
- [ ] The security gate below.
- [ ] Before the first public release, and after a change to data, third parties, sign-in, price or tracking: the launch checklist below. Every point has its verdict in `docs/LAUNCH.md`.
- [ ] The working branch is pushed and its preview deployment is ready. Look at the preview.
- [ ] The specification and the design describe what is about to go live.

## Ask

Tell the owner in a few lines what goes live, what was checked with numbers, which security test round covers this commit and what it did not cover, which security findings stay open and with which severity, which points of the launch checklist are open, what was not checked, and how to roll back. Then ask, as the last paragraph of the message, whether to release. Proceed only on a yes.

A standing approval exists only when the owner gave one for a stated time, and it is written in `.claude/release-approval.json` with its end. It ends by itself. Commit the file with the handover; it holds no secret and ends by its date. Never write that file on your own initiative, and never register a guard and bypass it in one step. A release under a standing approval still passes every check, the QA plan and the security gate, and it is listed at the top of the handover. The push guard asks in spite of a standing approval when `docs/SECURITY_TESTS.md` holds no round for the commit that is pushed.

## The security gate

You refuse the release when one of these is true. You do not weigh them and you do not ask the owner to wave one through:

- **A round not run.** `docs/SECURITY_TESTS.md` holds no security test round for this release, or a short round where the change touched sign-in, data, admin functions, a new server entry point, headers, the proxy or a new outside service.
- **A record for another commit.** The round names a commit other than the one that is released. Changes to documents after the round are fine. Any other change needs the affected tests again.
- **An open finding of severity critical or high.**
- **A blocker failed or was not tested**, or a control that applies has no result. "Not tested" counts as open. The eleven blockers are marked in `docs/SECURITY.md`.
- **A secret that ever reached the repository or a log was not rotated.**

When one is true, call the security architect (the `security-architect` skill, sections "Security test" and "Release"), say which line stopped the release, and wait. A finding of severity medium does not block: name it in the question to the owner with its date or the owner's written acceptance.

Your part is to check the record. Open `docs/SECURITY_TESTS.md`, compare its line `Commit:` with `git rev-parse HEAD` of the commit you release, read the line "Gate", and look at one piece of evidence. `docs/security/last-round.json` has to say the same in short: the same commit, no finding of severity critical or high with a state other than `closed`, and nothing under `failed` or `not_tested`. When the two differ, the release waits until they agree.

## The launch checklist

A gate before the first public release, and again when a change touches data, third parties, sign-in, price or tracking. It is applied with judgement and never forced. For each of the eleven points `docs/LAUNCH.md` records one of two verdicts:

- **Applies**, with the document, page or test that settles it.
- **Does not apply**, with the reason.

A point that does not apply is not built. A point without a verdict is open: name it in the question to the owner, who decides whether the release waits. If the project has no `docs/LAUNCH.md` yet, write it first with the eleven rows below.

| # | Point | Typically does not apply when |
| --- | --- | --- |
| 1 | Privacy policy | Nobody but the owner can reach the product. |
| 2 | Terms of service | There is nothing to use, rely on or sign in to. |
| 3 | Refund policy | Nothing is sold. One sentence in the terms says so. |
| 4 | Cookie policy | Everything stored on the device is needed for a function the visitor asked for. A section of the privacy policy lists it. |
| 5 | Cookie consent banner | Nothing is stored or read for tracking, advertising or statistics. |
| 6 | Check form consents | There is no form. |
| 7 | Collect only needed data | It always applies. |
| 8 | Audit third-party SDKs | It always applies. |
| 9 | Remove dark patterns | It always applies. |
| 10 | No hidden fees | Nothing is sold. The product then says that it is free. |
| 11 | Say what the product costs and what it tracks, in one line, where people see it | It always applies to a public product. |

Points 6 to 8 are the security architect's privacy audit (the `security-architect` skill, section "Release"). Who is responsible, whether the product is free or paid, and the line of point 11 come from the product manager (the `product-manager` skill). You check that the record is complete and that what it names exists: open the pages, read the line on a phone width, and compare one statement of the privacy policy with the facts.

## Release

1. Fast-forward the production branch to the checked commit:

```bash
git push origin <working-branch>:main
```

2. Check on the hosting that the production deployment is ready and comes from that commit.
3. Open the live site. Run the main checks against it (`docs/DEVELOPMENT.md`, "After a release"). The security architect runs the live half of the security test round: ordinary requests only. A browser run compares what the live address really loads and stores with the privacy policy.
4. If something is wrong: roll back by promoting the previous deployment on the hosting, say so at once, and open a story. A rollback of the hosting does not roll back the database: the releases table says for a release with a migration whether the version before it still runs.

## After

- [ ] A row in the releases table of `docs/DEVELOPMENT.md`: version, commit, date, what, the QA round and the security test round that cover it, and its migration if it carries one.
- [ ] The live half is added to the round in `docs/SECURITY_TESTS.md`.
- [ ] The check of the live site is added to the round in `docs/QA.md`, and section 8 of `docs/PRIVACY_AUDIT.md` has the date of the browser run. A release that changed what pages load is measured against the live address, and the table goes into `docs/PERFORMANCE.md`.
- [ ] Stories closed, each with a comment on what was done and how every line of "Done when" was shown.
- [ ] The overview page has the version, the date, what was checked and what was not.
- [ ] The handover is rewritten.
- [ ] Ask the owner whether the working branch may be removed and whether to set a release tag (`v<version>`). On a yes, do it; a session that cannot delete a branch or push a tag writes the exact clicks into the handover for the owner.

Credits: Syed Ishaq B. | ishaqzafar.com
