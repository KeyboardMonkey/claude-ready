# <Project>: security specification

Which security controls this product has, who decided what, and how each control is proven. The security architect (`/security-architect`) writes this file at specification and design time, before code is written, and keeps it true with every change. The dedicated security test round proves it before go-live; its record is `docs/SECURITY_TESTS.md`.

The controls are the security baseline of the kit this project was set up with: `references/security-baseline.md` of the vibe-ready plugin, or https://github.com/KeyboardMonkey/claude-ready/blob/main/plugins/vibe-ready/references/security-baseline.md without the plugin. That page gives the reason, the way to verify and the form on the default stack for every identifier below. Read the row there before you build or test a control.

Last reviewed: <date>, <version>, by <which session>.

## 1. Threat model

`docs/spec/spec.md`, section 6, names what is worth protecting, the three most likely abuses and what must never happen. This table carries that through to the controls. Remove a row that cannot apply and say why; add what is special to this product.

| Who | What they try here | What would be lost | Controls that answer it |
| --- | --- | --- | --- |
| A stranger with the public key | <Asks the data interface for every table> | <Which data> | AUT-04, AUT-05, DBP-02 |
| An automated scanner | <Known framework flaws, `.env`, source maps, secrets in the bundle> | <What> | SEC-01, SEC-04, DEP-04 |
| A signed-in user | <Changes an id, sends extra fields, calls an admin function directly> | <What> | AUT-02, AUT-03, AUT-07, AUT-08 |
| An abuser of functions that cost money | <Loops the sign-in mail or a costly call> | <Money, the mail quota, availability> | LIM-01, LIM-02, LIM-03 |
| A supply chain attacker | <A malicious or invented package> | <Build secrets, every visitor> | DEP-01 to DEP-04, REP-04 |
| Someone who writes text the coding assistant reads | <Instructions hidden in an issue, a page, a tool answer> | <The repository, tokens> | DEV-01, DEV-02, ACC-04 |
| The assistant itself, without intent | <Removes a check or a test to make something work> | <A control that existed yesterday> | DEV-01, AUT-01 |

Misuse of each main function (`BUS-03`), written before the function is built:

| Function | How a dishonest user would misuse it | What stops them | Test |
| --- | --- | --- | --- |
| <Function> | <One sentence> | <Control, requirement> | <Path of the test> |

## 2. Architecture decisions

Trust boundaries, where secrets live, row level security per table, least privilege, third parties, headers and rate limits are in `docs/spec/design.md`, section 6. This section holds what the baseline needs beyond that.

### What stands in front of the application

| Question | Answer |
| --- | --- |
| Does a proxy or firewall stand in front of the host? | <No. Or: which one, and for which host name> |
| Is it a stated protection of this product? | <No. Or yes: then `PLT-02` applies and the origin is locked> |
| The origin lock | <Not needed, and why. Or: the secret header, where the rule lives, the second condition, the exempted paths, who holds the secret, when it was last changed> |
| What stays outside the lock | <Services the browser reaches directly, exempted paths, and what protects each> |
| Proven by | <Round and date in `docs/SECURITY_TESTS.md`, and the scheduled check> |

### Entry points and their audience (`AUT-01`)

The list is `docs/security/entry-points.json`: one entry per way into the server side, with what it does, its audience, where its check sits and the test that proves it. It is a file of its own so that a program can read it. A test derives the entry points from the source tree and fails when one is missing in the file, or is listed there and gone: <path of the test>. A new entry is written in the same commit as the code that adds it.

| Kind | Where the test finds them | How many today |
| --- | --- | --- |
| <page with private data, action, route, database function, table, view, bucket, scheduled job, webhook, routing layer> | <Folder, file pattern or migration> | <n> |

### Public names (`SEC-02`)

Only these values may carry the prefix that puts them into the client bundle: <list of names>.

### Outside hosts (`HDR-01`, `OUT-01`, `PRI-03`)

| Host | What for | Called from | In the policy header | In the privacy notice |
| --- | --- | --- | --- | --- |
| <host> | <Purpose> | <browser, server> | <yes, not needed> | <yes, not needed> |

What each host receives, why and for how long is in `docs/PRIVACY_AUDIT.md`. A host that a proxy or the hosting adds by itself belongs in both lists.

### How each secret is replaced (`SEC-01`)

| Secret (name only) | Used by | Steps to replace it | Last replaced |
| --- | --- | --- | --- |
| <Name> | <Which code, which environment> | <Rotate, deploy, revoke the old one, read the logs> | <date> |

## 3. The baseline controls

One row per control. **Applies**: `yes`, or `no` with the reason. **Status**: `built`, `open` with the story, or `accepted until <date>` with the owner's reason in section 6. **Proven by**: the automated test, and the round in `docs/SECURITY_TESTS.md` that last verified it. The eleven controls marked "blocker" are never waived: a release is refused while one of them has failed or has no result.

### Identity and sessions

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| IDN-01 | The caller's identity comes from a session or token the server verified | <yes, no: reason> | <status> | <test, round> |
| IDN-02 | Sign-in links and codes work once, expire within an hour, and return only to listed addresses | | | |
| IDN-03 | Sign-out ends the session on the server; deleting an account ends all its sessions | | | |
| IDN-04 | Unused sign-in methods are off; open registration is a decision | | | |
| IDN-05 | If passwords: a maintained identity service stores and checks them | | | |

### Authorisation and data access

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| AUT-01 | A list of all entry points with their audience, and a test that fails when one is missing | | | |
| AUT-02 | Blocker. Each protected entry point or its data layer checks permission itself | | | |
| AUT-03 | Blocker. Access to an object is decided by ownership or role, for read, create, change and delete | | | |
| AUT-04 | Blocker. The data store denies by default: row rules on every reachable table, per operation, least grants | | | |
| AUT-05 | If any: views and functions with owner's rights cannot be reached from outside without their own check | | | |
| AUT-06 | Roles and rights never come from data the user can edit | | | |
| AUT-07 | Requests write only named fields; answers hold only what the screen needs | | | |
| AUT-08 | Blocker, if admin functions: server only, a server-held admin list checked on every call, refused when the list is missing | | | |
| AUT-09 | A personal answer is never stored in a shared cache | | | |

### Input and output

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| INP-01 | Blocker. The server validates all outside input against a schema | | | |
| INP-02 | Queries and commands take values as parameters | | | |
| INP-03 | Untrusted text is escaped; raw HTML is sanitised; no code is built from text | | | |
| INP-04 | If input sets a link or redirect: allowed schemes and own paths only | | | |
| INP-05 | Changing requests refuse foreign origins | | | |

### Secrets and configuration

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| SEC-01 | Blocker. No secret in source, history, bundle, payload or error text; a leaked one is replaced | | | |
| SEC-02 | Blocker. Only listed public names reach the client bundle | | | |
| SEC-03 | Secrets are random, differ per environment, have no fallback; no default or demo account in production | | | |
| SEC-04 | Production serves no debug output, test pages, source maps, `.env`, `.git` | | | |
| SEC-05 | Secrets are stored write-only per environment; previews get no production secret | | | |

### Dependencies and supply chain

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| DEP-01 | A new package is checked (name, owner, age, downloads, repository) and its reason is in the commit | | | |
| DEP-02 | Builds install exactly the committed lockfile | | | |
| DEP-03 | Install scripts and git dependencies are off; new versions wait a set time | | | |
| DEP-04 | Blocker. Known vulnerabilities are checked before each release and weekly, against the advisory database and the framework's security page | | | |

### Working with a coding assistant

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| DEV-01 | Every change is read as a full diff before a release; security tests come from the specification | | | |
| DEV-02 | The assistant cannot read production secrets or production personal data and asks before deleting or releasing | | | |

### Headers and browser policies

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| HDR-01 | A Content-Security-Policy header on every HTML answer, with only named outside hosts | | | |
| HDR-02 | `nosniff`, Referrer-Policy, HSTS of a year or more, Permissions-Policy | | | |
| HDR-03 | If any cross-origin header: a fixed list of origins, never open with personal data | | | |

### Limits and abuse

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| LIM-01 | Blocker. Every function that sends mail, costs money, checks a code or writes data has a shared limit per user and address | | | |
| LIM-02 | Every list, body, query and outside call has an upper bound; each user a storage limit | | | |
| LIM-03 | The owner is warned before a quota runs out and when errors or refused sign-ins pile up | | | |

### Errors and logs

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| LOG-01 | Errors show a general message; details stay on the server | | | |
| LOG-02 | Blocker. When a check errors or its service is silent, access is refused | | | |
| LOG-03 | Sign-ins, refusals, admin steps, exports and deletions are logged without tokens or content | | | |
| LOG-04 | A `security.txt` names a contact that is read | | | |

### Privacy by design

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| PRI-01 | A table of every personal data item; nothing outside it is collected | | | |
| PRI-02 | Export and deletion on request by a tested procedure | | | |
| PRI-03 | The site's statements are compared with a measurement of the live site before each release | | | |
| PRI-04 | No real user data in development, previews, tests or assistant conversations | | | |

### Client storage

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| CLI-01 | Browser storage holds no secret and no data of others, and is read as untrusted input | | | |
| CLI-02 | Sign-out removes the account's data from the browser | | | |

### Outbound calls, webhooks, scheduled jobs

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| OUT-01 | The server calls only listed addresses | | | |
| OUT-02 | If webhooks or scheduled endpoints: signature, fresh time stamp, once per event; a job secret | | | |

### Business logic

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| BUS-01 | If another person or money is affected: values and steps are decided on the server | | | |
| BUS-02 | If once-only actions exist: they hold when sent twice at the same moment | | | |
| BUS-03 | The misuse table of section 1 is filled for each main function | | | |

### Files and AI features

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| FIL-01 | If uploads: limited in size, number and type, checked by content, stored under a server-made name | | | |
| FIL-02 | If uploads: private storage with an ownership rule; never served as a page of the site | | | |
| AIF-01 | If the product calls a model: its output is untrusted input everywhere | | | |
| AIF-02 | If the product calls a model: the key stays on the server, with a limit per user and a spending cap | | | |
| AIF-03 | If the product calls a model: tools run with the user's rights and ask before they delete, pay, send or publish | | | |
| AIF-04 | If the product calls a model: hidden instructions hold no secret and are no access check | | | |

### Hosting and the edge

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| PLT-01 | HTTPS only, TLS 1.2 or later, plain HTTP redirected | | | |
| PLT-02 | Blocker, if a proxy or firewall is a stated protection: no address answers past it | | | |
| PLT-03 | If a proxy is in front: encrypted to the origin, certificate verified | | | |
| PLT-04 | Previews ask for a sign-in; bypasses are listed and few | | | |
| PLT-05 | If a proxy or firewall is in use: managed rules on, rules published and read back | | | |
| PLT-06 | Features that rewrite pages, add scripts, set cookies or send reports are off or declared | | | |
| PLT-07 | Server code runs in a region that fits the data and the notice | | | |

### The database platform

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| DBP-01 | The database advisor shows no error before a release with a schema change | | | |
| DBP-02 | Only needed schemas and features are exposed | | | |
| DBP-03 | Direct connections need TLS and are closed or limited to known addresses | | | |
| DBP-04 | A scheduled, encrypted dump outside the platform, and a restore that was tried | | | |

### Repository and continuous integration

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| REP-01 | A push to the production branch is gated | | | |
| REP-02 | A secret scanner ran over the full history and runs on every push | | | |
| REP-03 | Dependency alerts and security updates are on | | | |
| REP-04 | Workflow token read-only, actions pinned to a commit hash, no production secret in a workflow | | | |
| REP-05 | Installed apps, deploy keys and integrations are few and reviewed | | | |

### DNS and mail

| Id | Control | Applies | Status | Proven by |
| --- | --- | --- | --- | --- |
| DNS-01 | Mail records match the use: a domain that sends none says so | | | |
| DNS-02 | No record points to a service that is no longer used | | | |
| DNS-03 | DNSSEC is active | | | |

### Accounts of the owner

An agent cannot see these. The owner confirms each, with the date.

| Id | Control | Applies | Status | Confirmed by the owner on |
| --- | --- | --- | --- | --- |
| ACC-01 | Every account has a second factor by app, passkey or key | | | |
| ACC-02 | Recovery codes are stored away from the second factor | | | |
| ACC-03 | The mailbox behind the accounts is the best protected and independent of the domain | | | |
| ACC-04 | Every token has one purpose, the smallest scope and an end date; tool connections are listed | | | |
| ACC-05 | The registrar account has a transfer lock and automatic renewal | | | |

## 4. Extended controls: the owner's decisions

Each costs money, needs a product from outside, or changes daily use. The security architect puts each to the owner with what it costs and when it becomes proportionate (the baseline page, section 4). A decision has a date, and it is asked again when the condition in the last column becomes true.

| Id | Control | Cost or need here | Decision | Date | Ask again when |
| --- | --- | --- | --- | --- | --- |
| EXT-01 | A second factor for admin access | <What> | <adopted, declined: reason> | <date> | <Condition> |
| EXT-02 | The same answer for known and unknown addresses | | | | |
| EXT-03 | Inactivity and absolute limits for sessions | | | | |
| EXT-04 | Fresh proof of identity for dangerous admin steps | | | | |
| EXT-05 | A vault for secrets | | | | |
| EXT-06 | A component list per release and a service that watches packages | | | | |
| EXT-07 | A review or test by a person from outside | | | | |
| EXT-08 | A strict script policy with nonce or hash | | | | |
| EXT-09 | A malware scan for uploads | | | | |
| EXT-10 | A bot check on public forms | | | | |
| EXT-11 | Logs kept in a separate system | | | | |
| EXT-12 | A one-page plan for a data breach | | | | |
| EXT-13 | Session tokens that scripts cannot read | | | | |
| EXT-14 | Time limits on outside calls | | | | |
| EXT-15 | An own mail service for mail to users | | | | |
| EXT-16 | Enforcement and scanning by the repository host | | | | |
| EXT-17 | An access gate in front of the admin page | | | | |
| EXT-18 | A paid platform plan | | | | |
| EXT-19 | HSTS for all subdomains with preload, and CAA records | | | | |
| EXT-20 | A second database project and hosting environment for tests | | | | |

## 5. The owner's steps

What no session can do or see. Each has the exact clicks in the handover until it is done.

| # | Step | Where | Done on |
| --- | --- | --- | --- |
| 1 | Confirm the table of who may read and change what (`docs/spec/spec.md`, section 6) | <Chat, date> | <date> |
| 2 | Confirm the rules of engagement for the security tests (`docs/SECURITY_TESTS.md`, section 2) | | |
| 3 | Decide on each extended control of section 4 | | |
| 4 | Switch on the second factor on every account and store the recovery codes (`ACC-01`, `ACC-02`) | <Each account> | |
| 5 | Go through the list of tokens and tool connections (`ACC-04`), now and every three months | | |
| 6 | Know the three emergency moves: roll back a release, take a function down, switch the proxy or the host into its attack mode | <Where each is> | |
| 7 | Try the admin page once with a normal account, in every full round | | |
| 8 | <Settings a session cannot reach: the exact clicks> | | |

## 6. Accepted risks

Only the owner accepts a risk, in writing, with an end date. A Critical or High finding and a failed blocker are never accepted.

| What | Why it is accepted | Until | Decided on | Story |
| --- | --- | --- | --- | --- |
| <Control or finding> | <Reason> | <date> | <date> | <Key> |

## 7. Security in the way of working

| Step of the path | Security work | Written down in |
| --- | --- | --- |
| Plan | Each story answers one question: does it touch identity, data, admin functions, a new outside service or a new entry point? If yes, it gets the label `security`. The security test round of the release is a story of its own. | Tracker |
| Specify | Who may do what, as a table. What must never happen. The misuse lines of section 1. | `docs/spec/spec.md`, this file |
| Design | Which controls apply and where each check sits. New rows in the lists of section 2. The decisions of section 4. | `docs/spec/design.md`, this file |
| Build | A control and its test in the same commit; the test was seen failing once. A reader with fresh context reads each change that carries the label. | Git |
| Check | Area H of the QA plan: the automated security set. | `docs/QA.md` |
| Security test | The dedicated round, by testers who did not write the code. | `docs/SECURITY_TESTS.md`, `docs/security/last-round.json` |
| Release | The gate: a round for the commit that is released, no open Critical or High finding, no control without a result. The live half after the release. | `docs/SECURITY_TESTS.md`, `docs/DEVELOPMENT.md` |
| Operate | The table below. | `docs/HANDOVER.md` |

| How often | What | Last done |
| --- | --- | --- |
| Weekly | The dependency audit and the vendors' security posts (`DEP-04`); the database advisor; the origin lock, when there is one | <date> |
| Monthly | Update dependencies; look at refused sign-ins and the admin log | <date> |
| Every 3 months | Settings against this file; accounts and tokens; export and deletion with a test account; the restore of a backup | <date> |
| Yearly, or when a trigger is touched | A full security test round | <date> |
| At once | A security release of the framework or the platform: read it within a day and decide | |
