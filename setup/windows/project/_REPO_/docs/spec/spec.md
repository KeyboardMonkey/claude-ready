# <Project>: specification

What the product must do, for whom, and what it will not do. Requirements are numbered and never renumbered. An owner decision is marked as one, with its date.

Status: <describes the product as planned for version <x>, or as built in version <x>>. Last changed: <date>.

## 1. Purpose

<Two or three sentences: what it is, for whom, the one thing it must do well.>

## 2. Users and their jobs

| Who | What they come to do | On what |
| --- | --- | --- |
| <User> | <Job> | <Phone, computer> |

## 3. Requirements

How this section is kept:

- **One number per requirement, for good.** Numbers run through all groups. A number is never reused and never moved. A requirement that is dropped keeps its row and says "dropped in <version>" with the reason.
- **A sentence that can be checked.** Each requirement names what a test, a check of the QA plan or a look at the screen can prove. "Fast" is not a requirement; a number is.
- **The owner's part is marked.** A requirement the owner decided carries *Owner decision* and the date. A group that came from a request of the owner opens with *Owner request* of <date> and the request in the owner's words. What a session chose because the owner said "you decide" is marked as the session's choice.
- **A group per function.** A new function gets a new group with the next free numbers, so that a reader finds everything about it in one place.

### <The core function>

| # | Requirement | Since | Status |
| --- | --- | --- | --- |
| 1 | <The product ... A sentence that can be checked.> | <version> | <built, planned, dropped in <version>: reason> |
| 2 | <... *Owner decision* of <date>: <the choice, and between which options>.> | <version> | |

### What the product says about itself

Needed as soon as the product is public. The facts behind these requirements are in `docs/PRIVACY_AUDIT.md`, the verdicts in `docs/LAUNCH.md`.

| # | Requirement | Since | Status |
| --- | --- | --- | --- |
| <n> | The product says in one line, on the first page and at the foot of every page, what it costs and what it tracks. The line says only what is true of the live address. | <version> | |
| <n> | The privacy notice is true to the code and to the running site: a change to what is stored or sent changes the notice in the same release. | <version> | |

### Speed

The budgets a release keeps. How they are measured, and what the numbers can and cannot say, is in `docs/PERFORMANCE.md`.

| # | Requirement | Since | Status |
| --- | --- | --- | --- |
| <n> | <What a page loads: at most <n> kB of script, <n> kB in all and <n> requests on a first visit.> | <version> | |
| <n> | <A release is not slower than the one before: in a pair of the two builds no page takes more than <n> percent longer until every control answers.> | <version> | |

## 4. Out of scope

- <What it will not do, and why.>

### Constraints

What every requirement has to stay inside. Each is an owner decision with its date.

- Hosting, data and region: <where it runs and where data must stay>.
- Address: <the domain>.
- Money: <free with every feature, or what is sold; the budget that must not be exceeded>.
- Never: <for example no tracking, no advertising, no third-party script without a decision>.

## 5. Data

| Data | Whose | Where it is stored | Who can read it |
| --- | --- | --- | --- |
| <What> | <Whose> | <Browser, database and region> | <Who> |

## 6. Security

Filled by the security architect (`/security-architect`, section "Specification") and kept true with every change. The controls that follow from it, with their status and the owner's decisions, are in `docs/SECURITY.md`.

### Threat model

- Worth protecting: <data, accounts, money, the owner's name>.
- Who could misuse it: <a stranger, a signed-in user, a former user, a script>.
- The three most likely abuses, each with the requirement that prevents it:
  1. <Abuse> (requirement <#>)
  2. <Abuse> (requirement <#>)
  3. <Abuse> (requirement <#>)

### Data classification

| Data | Personal data | Where it is stored | Kept for |
| --- | --- | --- | --- |
| <What> | <yes, no> | <Browser, database and region, third party> | <How long> |

### Sign-in and roles

| Role | Signs in with | May read | May change |
| --- | --- | --- | --- |
| <Visitor, user, admin> | <Method, or "no sign-in"> | <What> | <What> |

### What must never happen

- <For example: one user reads another user's rows.>

## 7. Owner decisions

| Date | Decision |
| --- | --- |
| <date> | <What was decided, and between which options.> |

## 8. Backlog

Ideas and later versions, each with its story key. Nothing here is promised. The tracker holds the full backlog with its "Done when" lists; this section names what is planned for the product itself.

| Item | Notes | Story |
| --- | --- | --- |
| <What> | <What is known, what it needs first> | <Key> |
