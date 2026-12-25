# <Project>: quality assurance

Part 1 to 3 are the standing plan. Part 4 is the record of every round. The dedicated security test round is a step of its own after the QA round; its rules and its record are in `docs/SECURITY_TESTS.md`.

## 1. The plan

| Area | Question | How | Where |
| --- | --- | --- | --- |
| A. Logic | Does the core decide every case correctly? | Unit tests with known cases, plus properties checked over many generated cases. | `<command>` |
| B. Content | Is every text and every answer the product gives right, complete and clear? | Property tests; an independent read of a printed sample; a written record of generated content that shows every change. | `<command, files>` |
| C. Functions | Does everything a user can do work? | Click-through flows in a browser, one per function. | `<script>` |
| D. Picture and motion | Does what should move, move, the first time and every time after? | Screenshots before and during, compared. | `<script>` |
| E. Pages | Does every page load without errors in three window sizes, by day and by night? Anything sticking out sideways, too small for a finger, too low in contrast? | A page sweep with measurements taken in the page. | `<script>` |
| F. Keyboard | Can it be used without a mouse, is the focus visible? | Part of the flows. | `<script>` |
| G. Build | Lint, types, production build. | The check commands. | `<commands>` |
| H. Security | Can a stranger, or a signed-in user, read or change what is not theirs? Does a secret leave the server? | The automated security set (`/security-architect`, section "QA"): database advisor, a test per policy, refused requests, headers, secret scan, dependency audit. | `docs/DEVELOPMENT.md`, "Security checks" |
| Speed, when a change touches what pages load | Does a page load more than its budget? Is the new build slower than the one that is live? | Bytes and counts against the budgets, which do not depend on the machine. Times only as a pair of two builds measured alternately in the same minutes. | `<script>`, `docs/PERFORMANCE.md` |
| Statements, after every release | Is what the product says about itself (hosts, cookies, tracking, where data goes) what a browser meets on the live address? | A browser run that lists every host, cookie and storage key and compares them with the privacy notice. | `<script>`, `docs/PRIVACY_AUDIT.md`, section 8 |
| After the round | Does the product hold when someone who did not write it tries to break it? | The dedicated security test round (`/security-architect`, section "Security test"), on the commit this round checked. Recorded in `docs/SECURITY_TESTS.md`. | `docs/SECURITY_TESTS.md` |

Limits: tap targets at least 24 by 24 CSS pixels, text contrast at least 4.5:1, or 3:1 for large text (WCAG 2.2, criteria 2.5.8 and 1.4.3).

A block that is a link reacts as a whole (`docs/spec/design.md`, "Interface rules"). Areas E and F check every card or row that is a link or a button: pointing at it and reaching it with the keyboard change the background of the entire block, pressing it shows a pressed state, nothing stays highlighted after a tap on a touch screen, the text keeps its contrast in every state, and with reduced motion switched on the change happens without a transition.

| When | What |
| --- | --- |
| Every commit | G and the tests. |
| Every release | Everything, A to H. |
| The logic or a text template changes | A fresh content read on cases not used before, in addition. |
| Sign-in, access rules or secrets change | H. |
| A change touches what pages load: an import of the shared layout or header, a new page, a new dependency, anything a page computes on the server | Speed, as a pair: the live build on one port, the new one on another. The table goes into the round's record and into `docs/PERFORMANCE.md`. |
| After a release | The main checks, the statements and the speed measurement against the live address. |

### Rules that came out of the findings

Each of these was a finding once. It is tested now, so it stays true. Add a rule when a fix can recur, with the check that holds it.

1. What the product says about itself is looked at in a browser on the live address before it is published and after every release. A note in a document is not evidence.
2. A check looks at what a person sees. A page that behaves differently for a browser driven by a program is checked the way a person's browser gets it.
3. What a page loads is counted, not assumed. A time is only compared between two builds measured alternately in the same minutes.
4. <A rule of this product, with the test or script that holds it.>

## 2. A round

How to run it. Start from a production build that was started after the build.

```bash
<the check commands>
```

```bash
<start the production build on a port>
```

```bash
<the browser checks, one line each, with the folder for their output>
```

Each script ends with a count of passed and failed checks and an exit code other than 0 when something failed.

1. Run everything, areas A to H. Record the numbers: "140 of 140", never "all good".
2. For content: print a sample as plain text and give it to reviewers who have not seen the code's reasoning and who work each case out themselves. Check every finding against the code before changing anything; reviewers are wrong too.
3. Fix what is confirmed. Each fix that can recur becomes a test, and its rule joins the list in part 1.
4. What stays open gets a story and a line in the record with the reason. A security finding gets a severity; one of severity critical or high blocks the release.
5. Hand the checked commit to the security architect for the dedicated security test round. A commit that changes after this round, other than in documents, is checked again.
6. After the release, run the main checks again against the live site and record that too.

A round for a small change runs less than the whole plan only when the record says which areas were not run and why the change cannot touch them.

### A campaign with independent reviewers

For a release that changes the logic, adds a way of looking at the content, or follows a report of wrong answers. Several reviewers work at the same time, each with one lens. None sees the others' results or the code's reasoning first. In a session these are separate agents with fresh context; a person can take any of the lenses, and the record says which were models.

| Reviewer | Reads | Looks for |
| --- | --- | --- |
| <Rules> | <A fresh sample of the content as plain text> | <A wrong answer, a wrong reason, a second defensible answer that is marked wrong; each against its source> |
| <Clarity> | <Another fresh sample, and the texts a user sees> | <What the answer depends on that is not said; wording that allows two readings> |
| <Picture> | <The same cases on the screen, in every view> | <Any difference between a picture and the data behind it> |

1. **Check before changing.** Every finding is checked against the code and its source. A finding that does not hold is recorded as such, with the reason.
2. **Fix the cause once.** One pattern is one fix, at the place that produces it, with a test that would have caught it.
3. **Read again.** The fixed version gets a second read on new cases by a reviewer who did not do the first. The campaign ends when that read finds no wrong answer.

## 3. What the checks cannot tell

| Not covered | Why | Who can check it | Story |
| --- | --- | --- | --- |
| Speed and heat on a real device | A headless browser with software rendering says nothing about speed. `docs/PERFORMANCE.md`, section 7. | The owner, on a phone and a computer | <Key> |
| Other browsers | <Which are not run> | <Who> | <Key> |
| Screen reader output | Needs a person with the tool | <Who> | <Key> |
| Anything behind the owner's mailbox or phone: a real sign-in, a mail that arrives, a second factor | A session has neither | The owner | <Key> |
| Professional sign-off of content | Needs a qualified person | <Who> | <Key> |
| A test by a security professional | The security test round is run by agents, who report what they covered and miss part of what a person finds | A security professional, when `docs/SECURITY.md` says it is proportionate | <Key> |

## 4. Record

### Round <n>, <date>, version <x>, commit <hash>

<One or two sentences: what this round is for. For a defect: the cause, and the fix.>

| Area | Result |
| --- | --- |
| A. Logic | <n of n tests> |
| B. Content | <sample size, findings, confirmed, fixed> |
| C. Functions | <n of n checks> |
| D. Picture and motion | <n of n> |
| E. Pages | <n of n> |
| F. Keyboard | <result> |
| G. Build | <result> |
| H. Security | <advisor result, n of n policy tests, n of n entry points refused, headers, secret scan, dependency audit; findings by severity> |
| Speed | <budgets kept or broken, the pair in `docs/PERFORMANCE.md`; or "not run: the change touches nothing a page loads"> |
| Looked at | <Which screens, in which widths, by day and by night> |
| Security test round | <round n in `docs/SECURITY_TESTS.md`, full or short, its gate> |
| Live site after release | <what was run, result; the statements against the privacy notice> |

Findings: <numbered, each with what was done: fixed in commit, or story key and reason; security findings with their severity>.

Not run in this round, and why: <the areas or scripts, and why the change cannot touch them>.

Cannot be checked by a session, and who can: <what, who, story>.

Found on the way: <a check that was wrong, a second defect, a thing seen and not changed>.
