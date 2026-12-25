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

The facts are in `docs/PRIVACY_AUDIT.md`: every place where the product stores or sends something, written by the security architect (`/security-architect`, section "Release") from the code, the project settings and a browser run on the running site, with file references. Nothing below is judged from memory. This table says where each question is answered and when it was last seen to be true.

| Question | Answered in `docs/PRIVACY_AUDIT.md` | Last audited |
| --- | --- | --- |
| What is stored in the browser? | Section 1 | <date> |
| Which requests leave the browser, and to whom? Where does each service run, and who operates it? | Sections 2 and 4 | <date> |
| What does each table hold, and who can read a row? | Section 3 | <date> |
| Which dependencies run in the browser, and which contact a server by themselves? | Section 5 | <date> |
| Which forms exist, and what does the page say next to each? | Section 6 | <date> |
| Is every sentence the product says about itself true on the running site? | Section 8 | <date of the last browser run on the live address> |

## 3. The eleven points

| # | Point | Verdict | Why | Settled by | Date |
| --- | --- | --- | --- | --- | --- |
| 1 | Privacy policy | <applies, does not apply> | <Reason> | <Page, file> | <date> |
| 2 | Terms of service | <applies, does not apply> | <Reason> | <Page, file> | <date> |
| 3 | Refund policy | <applies, does not apply> | <Reason: for example "nothing is sold"> | <Page, or the sentence in the terms> | <date> |
| 4 | Cookie policy | <applies, does not apply> | <Reason> | <Page, or the section of the privacy policy> | <date> |
| 5 | Cookie consent banner | <applies, does not apply> | <Reason: for example "nothing is stored for tracking or advertising"> | <Component, or none> | <date> |
| 6 | Check form consents | <applies, does not apply> | <Which forms exist> | <`docs/PRIVACY_AUDIT.md`, section 6, findings> | <date> |
| 7 | Collect only needed data | applies | <What is stored, and that each item has a function> | <`docs/PRIVACY_AUDIT.md`, sections 1 to 3> | <date> |
| 8 | Audit third-party SDKs | applies | <Which third parties and dependencies> | <`docs/PRIVACY_AUDIT.md`, sections 4 and 5> | <date> |
| 9 | Remove dark patterns | applies | <Which decisions the product asks for, and what was found> | <Walk-through, findings> | <date> |
| 10 | No hidden fees | <applies, does not apply> | <Reason> | <Page, test purchase, or the statement that everything is free> | <date> |
| 11 | Say what the product costs and what it tracks, in one line, where people see it | applies | <The line, word for word> | <First page and foot of every page> | <date> |

## 4. Open

| What | Why it matters | Who | Story |
| --- | --- | --- | --- |
| <A point that could not be judged, a finding, a decision that waits for the owner> | <Reason> | <Owner, a session> | <Key> |

## 5. Keeping this file

The release manager (`/release-manager`) reads it before the first public release: no verdict is missing, and every point that applies names what settles it. After a change to data, third parties, sign-in, price or tracking, `docs/PRIVACY_AUDIT.md` is brought up to date first, then the rows that the change touches are judged again and get a new date.
