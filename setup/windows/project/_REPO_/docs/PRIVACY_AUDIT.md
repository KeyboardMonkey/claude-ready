# <Project>: privacy audit

Every place where the product stores something or sends something: where, what, why, for how long, and the sentence of the privacy notice it has to match. Written by the security architect (`/security-architect`, section "Release") from the code, the project settings and a browser run on the running site, never from memory. It is the basis of the privacy notice, of the one line that says what the product costs and what it tracks, and of points 1 and 4 to 8 of the launch checklist in `docs/LAUNCH.md`.

Two rules hold this file together:

1. **The same piece of work.** When the product starts to store or send something new, this file and the privacy notice change in the commit that adds it. A new key, cookie, table column, host or package without its row here is a defect.
2. **A statement of the site about itself is checked against the running site.** What the product says about hosts, cookies, tracking and where data goes is looked at in a browser on the live address, before it is published and after every release. A note in a document is not evidence: settings change, and a proxy or a host adds scripts, cookies and reports that no line of the project's own code shows.

This is an audit by reading and measuring, not legal advice. Section 9 lists what the owner or a lawyer has to decide.

Last audited: <date>, version <x>, commit <hash>, by <which session>. Last browser run on the live address: <date>, from <where the machine stands>.

## 1. What is stored on the device

Everything the product writes into the visitor's browser or device: cookies, local storage, session storage, IndexedDB, cache storage, a service worker. Say which kinds the code does not use at all, and how that was searched.

| Key or cookie | Kind | What it holds | Written when | Removed when, or kept how long | Why: the function that needs it | Set by | The notice says |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <name> | <cookie, local storage, ...> | <Content, and whether it says anything about the person> | <The action of the visitor> | <On sign-out, after <n> days, never> | <Function. An entry without one is removed> | <File, package, or a third party in front of the site> | <The sentence, or the section> |

Read but not stored: <device properties the product reads to decide something, and that they are neither sent nor kept>.

What an address can carry: <parameters, and whether any of them says something about the person. They reach the hosting as part of the request>.

## 2. What is sent, and to whom

One row per recipient and purpose. A recipient is anybody whose server receives a request because of the product: the hosting, the database and sign-in service, a proxy in front of the site, a mail service, the product's own server routes, a model, a payment service.

| Recipient | Who operates it, and where it runs | What it receives | When | Why | Kept how long | The notice says |
| --- | --- | --- | --- | --- | --- | --- |
| <Hosting> | <Company, country; region of the functions, read from the settings on <date>> | <Every request: address, time, path, browser identification> | <Every page view> | <Delivering the site> | <As the provider states, with the page and the date it was read; or "its notice names no period"> | <Sentence or section> |
| <Database and sign-in> | <Company, region, read from the settings on <date>> | <Each field, also what the service records by itself: time, address, browser of a sign-in> | <Only after <action>; say what a visitor without an account sends: nothing, and how that was measured> | <Function> | <Until deletion, <n> months> | <Sentence or section> |
| <A proxy or network in front of the site> | <Company> | <Every request; what it adds: a browser check, a cookie, a measurement script, a report address> | <Every page view> | <Protection, the owner's decision of <date>> | <As stated> | <Sentence or section> |
| <The product's own server routes> | <Runs at the hosting> | <What each route reads and writes> | <When it is called, and by whom> | <Function> | <How long> | <Sentence or section> |

Nothing else: <the searches that show it. For example a search of the source for every call that leaves the browser or the server, and for the names of analytics and advertising products, with what each found>.

## 3. What the database holds

| Table | Column or kind of data | Personal data | Who can read a row | Kept how long | Deleted by | The notice says |
| --- | --- | --- | --- | --- | --- | --- |
| <table> | <What> | <yes, no> | <The owner of the row, an admin, nobody through the data interface> | <Until the account is deleted, <n> months> | <Which function or procedure, and its test> | <Sentence or section> |

Tables the sign-in service keeps by itself count as well: <which, and what is in them>. Logs and backups: <what they hold, and when they expire>.

## 4. Third parties the browser talks to

| What | Where it comes from | Third party? |
| --- | --- | --- |
| Fonts | <Built into the site, or loaded from <host>> | <yes, no> |
| Scripts | <The site's own bundles, or a script tag that points elsewhere> | |
| Pictures, sound, video, maps | <Own files, or <host>> | |
| Analytics, advertising, tag managers | <None, or which> | |
| Added by a proxy or the hosting on the live address | <What the browser run found> | |
| Functions of the browser that may use a server of its maker (speech, translation, spell check) | <Which the product calls, and what it hands over> | <Depends on the browser: say so in the notice> |

## 5. Dependencies that run in the browser

| Package | Version | What it is for | Contacts a server by itself? |
| --- | --- | --- | --- |
| <name> | <x> | <Purpose> | <No. Or yes: which host, when, with what> |

Installed and not used: <packages, and that removing one needs the owner's yes>. Packages that run on the server only and call out: <name, which host, what for>.

## 6. Forms, consents and nudges

| Form or decision | Fields | The text beside it | Ticked beforehand? | Links to the notice? | Finding |
| --- | --- | --- | --- | --- | --- |
| <Sign-in, contact, deletion, a choice the product asks for> | <Fields> | <Word for word> | <no> | <yes, no> | <None, or what is wrong> |

Looked for and not found: <a pre-ticked box, a countdown, a forced account, a refusal worded to shame, a hidden opt-out, a fee that appears late>. Soft nudges that stay: <which, and why each is fair>.

## 7. Material from others

For the legal notice and the credits.

| Material | Source | Licence | Recorded where |
| --- | --- | --- | --- |
| <Pictures, fonts, sound, data, code> | <Where it comes from> | <Licence, or "none recorded": then it is an open item> | <File> |

## 8. The statements, one by one

The heart of the audit. Every sentence the product says about itself, on the privacy notice, in the one line at the foot of the page, in a dialog or in the terms, with the fact it rests on and the last time it was seen to be true on the running site.

| # | The statement, word for word | Where it stands | The fact it rests on | Seen on the running site | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | <"No tracking, no advertising."> | <Foot of every page> | <Sections 2 and 4> | <date, how: the browser run, a test account> | <true, or what differs> |
| 2 | <"Deleting your account removes your address and your results at once."> | <Privacy notice, section <x>> | <Section 3, the deletion and its test> | <date, with a test account> | |

A statement without a fact is removed or the fact is built. A fact without a statement is added to the notice. A difference in either direction is a finding, and it blocks the release (`docs/SECURITY_TESTS.md`, section 10, point 5).

## 9. Open items

| # | Item | Why it matters | Who | Story |
| --- | --- | --- | --- | --- |
| A | <A finding, a decision only the owner can take, a question for a lawyer> | <Reason> | <Owner, a session> | <Key> |

Typical of a new product: whether an agreement on data processing is in force with each provider (only the owner's accounts show it); whether a postal address is published; how long unused accounts and logs are kept; whether the contact mailbox exists and is read.

## 10. How this was checked, and what was not

| Checked | How | Date |
| --- | --- | --- |
| The code | <The searches, with their words, and the files read> | <date> |
| The project settings | <Region, tables, analytics and protection settings, read through <connector>> | <date> |
| The providers' own statements | <Which pages> | <date read> |
| The running site, signed out | <A browser run that lists every host, cookie and storage key and compares them with the notice: `<command>`> | <date> |
| The running site, signed in | <The same with a test account> | <date> |
| Deletion and export | <With a test account: what was left, what the copy held> | <date> |

Not checked, and why: <for example the live site from another country, the settings of a service no session can reach, how long a provider keeps its logs>. Who can check it: <who>.
