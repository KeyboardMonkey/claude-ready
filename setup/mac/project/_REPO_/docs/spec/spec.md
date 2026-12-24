# <Project>: specification

What the product must do, for whom, and what it will not do. Requirements are numbered and never renumbered. An owner decision is marked as one, with its date.

## 1. Purpose

<Two or three sentences: what it is, for whom, the one thing it must do well.>

## 2. Users and their jobs

| Who | What they come to do | On what |
| --- | --- | --- |
| <User> | <Job> | <Phone, computer> |

## 3. Requirements

| # | Requirement | Since | Status |
| --- | --- | --- | --- |
| 1 | <The product ... A sentence that can be checked.> | <version> | <built, planned> |

## 4. Out of scope

- <What it will not do, and why.>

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

Ideas and later versions, each with its story key. Nothing here is promised.
