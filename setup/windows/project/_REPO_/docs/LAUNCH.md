# <Project>: launch checklist

What has to be settled before the product is shown to the public, and after every change to what it stores, whom it sends data to, how people sign in, what it costs or what it tracks. Each point gets one of two verdicts: **applies**, with what settles it, or **does not apply**, with the reason. A point that does not apply is not built: no cookie banner when nothing is stored for tracking or advertising, no refund policy when nothing is sold.

This is a check applied with judgement, not legal advice. Where a verdict rests on a reading of the law, say so in the row, and the owner decides whether a lawyer reads it.

Last checked: <date>, <version>, by <which session>.

## 1. Who is responsible

| | |
| --- | --- |
| Name published on the pages | <Name, as the owner decided on <date>> |
| Contact address | <An address that is read> |
| Postal address | <Published, or "not published, owner decision of <date>" and what follows from it> |
| Free or paid | <Free with every feature, or what is sold and at which price> |

## 2. The facts

Written by the security architect (`/security-architect`, section "Release") from the code and the project settings, with file references. For a larger product this is a file of its own, such as `docs/PRIVACY_AUDIT.md`, and this section points to it.

| Question | Answer |
| --- | --- |
| What is stored in the browser? | <Each key or cookie: what it holds, when it is written> |
| Which requests leave the browser, and to whom? | <Hosting, database, sign-in, fonts, scripts, pictures, analytics, payment> |
| What does each table hold, and who can read a row? | <Table, content, access rule> |
| Which dependencies run in the browser, and which contact a server by themselves? | <Name, purpose, yes or no> |
| Which forms exist, and what does the page say next to each? | <Form, fields, text> |
| Where does each service run, and who operates it? | <Service, region, company> |

## 3. The eleven points

| # | Point | Verdict | Why | Settled by | Date |
| --- | --- | --- | --- | --- | --- |
| 1 | Privacy policy | <applies, does not apply> | <Reason> | <Page, file> | <date> |
| 2 | Terms of service | <applies, does not apply> | <Reason> | <Page, file> | <date> |
| 3 | Refund policy | <applies, does not apply> | <Reason: for example "nothing is sold"> | <Page, or the sentence in the terms> | <date> |
| 4 | Cookie policy | <applies, does not apply> | <Reason> | <Page, or the section of the privacy policy> | <date> |
| 5 | Cookie consent banner | <applies, does not apply> | <Reason: for example "nothing is stored for tracking or advertising"> | <Component, or none> | <date> |
| 6 | Check form consents | <applies, does not apply> | <Which forms exist> | <Section 2, findings> | <date> |
| 7 | Collect only needed data | applies | <What is stored, and that each item has a function> | <Section 2> | <date> |
| 8 | Audit third-party SDKs | applies | <Which third parties and dependencies> | <Section 2> | <date> |
| 9 | Remove dark patterns | applies | <Which decisions the product asks for, and what was found> | <Walk-through, findings> | <date> |
| 10 | No hidden fees | <applies, does not apply> | <Reason> | <Page, test purchase, or the statement that everything is free> | <date> |
| 11 | Say what the product costs and what it tracks, in one line, where people see it | applies | <The line, word for word> | <First page and foot of every page> | <date> |

## 4. Open

| What | Why it matters | Who | Story |
| --- | --- | --- | --- |
| <A point that could not be judged, a finding, a decision that waits for the owner> | <Reason> | <Owner, a session> | <Key> |

## 5. Keeping this file

The release manager (`/release-manager`) reads it before the first public release: no verdict is missing, and every point that applies names what settles it. After a change to data, third parties, sign-in, price or tracking, the rows that the change touches are judged again and get a new date.
