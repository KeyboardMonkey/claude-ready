---
name: sprint
description: Take one piece of work from plan to handover along the fixed path: plan in the tracker, specification, design, build plan, build with tests, QA, release with the owner's agreement, handover. Use when starting work on a story, a feature, a milestone or a fix that is more than a one-line change.
---

# Sprint: one piece of work, start to finish

A sprint is one coherent piece of work that ends with a release. No step is skipped; for a small change a step can be one paragraph.

| Step | What you do | Written down in |
| --- | --- | --- |
| 1. Plan | Pick the stories. Each needs a "Done when" list; write it if it is missing and have the owner confirm it. Mark the story as started. | Tracker |
| 2. Specify | Add or change the numbered requirement. Mark the owner's decisions with their date. | `docs/spec/spec.md` |
| 3. Design | Say how it will be built and what it touches, before building. For anything a user sees: show a wireframe or a prototype first and wait for the owner's feedback. | `docs/spec/design.md` |
| 4. Build plan | Steps that can each be checked, and how each is checked. | The story, `docs/spec/build-plan.md` |
| 5. Build | Small commits on a working branch, each passing the checks. Tests are written with the change. A defect gets a test that fails without the fix. | Git |
| 6. Check | Run the `qa` skill: the plan in `docs/QA.md`, in full for a release. Findings are fixed or become stories. | `docs/QA.md` |
| 7. Release | Run the `release` skill. The push that changes the live site needs the owner's agreement. | `docs/DEVELOPMENT.md`, releases table |
| 8. Hand over | Run the `handover` skill. | `docs/HANDOVER.md`, tracker |

## While building

- Read the current documentation of a framework or a service before writing against it.
- Whatever the product can show, an address can show again: a parameter that selects the exact case. Bug reports and checks then name the case.
- For anything visible, look at it in a browser, in a phone width and a computer width, by day and by night.
- Work that you find and do not do becomes a story, now.
- A decision the owner makes goes into the specification and the decision log with its date.
- A rule that a program can check becomes a hook or a test in the same change.

## Done means

The checks pass. What is visible was looked at. The specification and the design describe the product as it now is. The work is committed and pushed. Story, handover and overview page are current. The report says what was checked and what was not.

## When something blocks

Access denied, a tool fails, a rule forbids the next step, the path is unclear: stop that step, state the blocker, give two or three options with a recommendation, and wait. In an unattended run, take the safest reversible option, write the blocker at the top of the handover, and continue with work that does not depend on it. Never work around a hook or an access limit.
