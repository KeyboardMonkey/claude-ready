# <Project>: quality assurance

Part 1 to 3 are the standing plan. Part 4 is the record of every round.

## 1. The plan

| Area | Question | How |
| --- | --- | --- |
| A. Logic | Does the core decide every case correctly? | Unit tests with known cases, plus properties checked over many generated cases. |
| B. Content | Is every text and every answer the product gives right, complete and clear? | Property tests; an independent read of a printed sample; a written record of generated content that shows every change. |
| C. Functions | Does everything a user can do work? | Click-through flows in a browser, one per function. |
| D. Picture and motion | Does what should move, move, the first time and every time after? | Screenshots before and during, compared. |
| E. Pages | Does every page load without errors in three window sizes, by day and by night? Anything sticking out sideways, too small for a finger, too low in contrast? | A page sweep with measurements taken in the page. |
| F. Keyboard | Can it be used without a mouse, is the focus visible? | Part of the flows. |
| G. Build | Lint, types, production build. | The check commands. |
| H. Security | Can a stranger, or a signed-in user, read or change what is not theirs? Does a secret leave the server? | The security architect's pass (`/security-architect`, section "QA"): database advisor, a test per policy, refused requests, headers, secret scan, a short penetration pass against the preview address only. |

Limits: tap targets at least 24 by 24 CSS pixels, text contrast at least 4.5:1, or 3:1 for large text (WCAG 2.2, criteria 2.5.8 and 1.4.3).

When: G and the tests on every commit; everything, A to H, on every release; a fresh content read whenever the logic or a text template changes; H also after every change to sign-in, access rules or secrets.

## 2. A round

1. Run everything, areas A to H. Record the numbers: "140 of 140", never "all good".
2. For content: print a sample as plain text and give it to reviewers who have not seen the code's reasoning and who work each case out themselves. Check every finding against the code before changing anything; reviewers are wrong too.
3. Fix what is confirmed. Each fix that can recur becomes a test.
4. What stays open gets a story and a line in the record with the reason. A security finding gets a severity; one of severity high blocks the release.
5. After the release, run the main checks again against the live site and record that too.

## 3. What the checks cannot tell

| Not covered | Why | Who can check it | Story |
| --- | --- | --- | --- |
| Speed and heat on a real device | A headless browser with software rendering says nothing about speed. | The owner, on a phone and a computer | <Key> |
| Other browsers | <Which are not run> | <Who> | <Key> |
| Screen reader output | Needs a person with the tool | <Who> | <Key> |
| Professional sign-off of content | Needs a qualified person | <Who> | <Key> |
| A full penetration test | The pass of area H is short and runs against the preview address only | A security professional | <Key> |

## 4. Record

### Round <n>, <date>, version <x>

| Area | Result |
| --- | --- |
| A. Logic | <n of n tests> |
| B. Content | <sample size, findings, confirmed, fixed> |
| C. Functions | <n of n checks> |
| D. Picture and motion | <n of n> |
| E. Pages | <n of n> |
| F. Keyboard | <result> |
| G. Build | <result> |
| H. Security | <advisor result, n of n policy tests, n of n endpoints refused, headers, secret scan, penetration pass; findings by severity> |
| Live site after release | <what was run, result> |

Findings: <numbered, each with what was done: fixed in commit, or story key and reason; security findings with their severity>.

Not tested in this round: <what, and why>.
