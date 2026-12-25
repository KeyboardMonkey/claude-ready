# The launch checklist

Eleven points to settle before a product is shown to the public for the first time. They are a check that is applied with judgement and never forced: for each point the project records one of two verdicts.

- **Applies**, with the document, page or test that settles it.
- **Does not apply**, with the reason in one sentence.

A point that does not apply is not built. A site that stores nothing for tracking gets no cookie banner, and a product that sells nothing gets no refund policy. An empty document that exists only to tick a box misleads the reader, and a banner that asks for a consent nobody needs is a dark pattern of its own.

The verdicts live in `docs/LAUNCH.md` of the project. The template for that file is in `templates/project/docs/LAUNCH.md` of this plugin.

This page is not legal advice. It names what to look at. Which law applies depends on where the owner is, where the users are and whether the product is a business. Where a verdict rests on a reading of the law, the record says so, and the owner decides whether a lawyer reads it.

## Who does what

| Role | Part |
| --- | --- |
| `build`, the intake | Asks who is responsible for the product and how people reach them, and whether anything is sold (questions 6 and 14). |
| Product manager | Keeps the answers true when the product changes: a new price, a new kind of data, a new audience. Writes the one line of point 11. |
| Security architect | Does points 6 to 8 as an audit, by reading the code and the project settings, and writes down the facts with file references. |
| Release manager | Holds the gate: before the first public release every point has its verdict in `docs/LAUNCH.md`, and every point that applies names what settles it. |
| QA analyst | Checks the pages that came out of it like every other page. |

## What this checklist does not cover

The eleven points settle what the product says and asks of people. Whether the product is secure is settled elsewhere and has its own gate: the controls in `security-baseline.md`, written into `docs/SECURITY.md` of the project, and the dedicated security test round in `security-testing.md`, recorded in `docs/SECURITY_TESTS.md`. The two meet in one place. A statement of the privacy policy is compared with a measurement of the live site before each release (`PRI-03` of the baseline), because a host or a proxy can add scripts, cookies and reports that no line of the product's own code shows.

## When the checklist is run

- Before the first public release: all eleven points.
- Again after a change to what is stored, to who receives data, to the sign-in, to a price, or to tracking of any kind: the points that the change touches.
- An audit of an existing project that is already public runs it once.

## The facts come first

Points 1, 4, 5, 6, 7 and 8 cannot be answered from memory. They are answered from an audit, which the security architect writes into the project as `docs/PRIVACY_AUDIT.md`; section 2 of `docs/LAUNCH.md` points to it. The template for that file is `templates/project/docs/PRIVACY_AUDIT.md` of this plugin. The audit reads the code and the settings, measures the running site, and lists:

1. Every place data is stored in the browser: cookies, local storage, session storage, IndexedDB. For each: the key, what it holds, when it is written.
2. Every request that leaves the browser, and to whom: the hosting, the database, a sign-in service, fonts, scripts, pictures, analytics, maps, video, payment.
3. Every table of the database, what a row holds, and who can read it.
4. Every dependency that runs in the browser, and whether it contacts a server by itself.
5. Every form, what it sends, and what the page says next to it.
6. Where each service runs (country or region) and who operates it.

For each of these the audit also says why it is needed, how long it is kept, and which sentence of the privacy notice it has to match.

A statement in a privacy notice that the audit does not support is removed or the audit is extended. The notice and the audit change in the same piece of work as the code.

**A statement of the site about itself is checked against the running site.** A proxy or a host adds scripts, cookies and reports that no line of the project's code shows, and a setting that somebody wrote down is not a setting somebody saw. Before a statement is published, and after every release, a browser run on the live address lists every host, cookie and storage key, and the audit records the date and the result for each sentence.

## The eleven points

### 1. Privacy policy

- **What it means.** A page that says who is responsible, what is stored and sent, why, on which legal basis, who receives it, how long it is kept, and which rights a person has.
- **Applies when** the product processes personal data. A public website almost always does: the hosting logs the IP address of every visitor. Under the General Data Protection Regulation of the EU this holds for every product offered to people in the EU.
- **Does not apply when** nothing is reachable by anyone but the owner, for example a tool that runs only on the owner's computer.
- **Produce.** A page reachable from every page of the product, in plain language, true to the audit. It names a contact that is read. It says what exists today, also where something is missing (for example: no button deletes an account yet, a message to the contact does).
- **Check.** Every statement on the page points to a line of the audit. The contact address exists and is read. The date on the page is the date of the last change.

### 2. Terms of service

- **What it means.** The rules for using the product, and what the owner does and does not promise.
- **Applies when** people rely on the product, create accounts, upload content, or pay. A free learning tool applies in a short form: what it is, that it can contain mistakes, what counts instead, fair use, liability.
- **Does not apply when** the product is a static page with nothing to use, rely on or sign in to.
- **Produce.** A short page. It promises no more than the owner can keep. Limits of liability are worded modestly and leave untouched what the law does not allow to be limited.
- **Check.** Nothing on the page contradicts the product or the privacy policy. Every promise on it is one the owner confirmed.

### 3. Refund policy

- **What it means.** What a buyer gets back, when, and how.
- **Applies when** anything is sold: a purchase, a subscription, a paid tier, a donation with something in return.
- **Does not apply when** nothing is sold. Then one sentence in the terms says so.
- **Produce.** When it applies: the policy, the statutory right of withdrawal where the buyer's country gives one, and the way to ask for a refund.
- **Check.** A test purchase is refunded the way the page says.

### 4. Cookie policy

- **What it means.** A list of what the product stores on a visitor's device and why.
- **Applies when** the product sets cookies or uses other storage on the device for more than the function the visitor asked for.
- **Does not apply as a page of its own when** everything that is stored is needed for a function the visitor asked for. Then a short section of the privacy policy lists what is stored and says why no banner asks.
- **Produce.** The list, from point 1 of the audit: key, purpose, lifetime.
- **Check.** Open the product in a fresh browser profile, use every function, and compare the storage the browser shows with the list.

### 5. Cookie consent banner

- **What it means.** A question to the visitor before anything is stored or read on their device that is not strictly necessary.
- **Applies when** something is stored or read for tracking, advertising, statistics, or any purpose the visitor did not ask for. This includes third-party scripts that do so.
- **Does not apply when** nothing of that kind exists. A banner is then wrong: it asks for a consent that has no object.
- **Produce.** When it applies: a banner on which "no" is as easy as "yes", nothing is ticked beforehand, and nothing is stored before the answer. The choice can be changed later.
- **Check.** In a fresh browser profile, before any click: the storage is empty and no request goes to a third party. After "no": still nothing beyond the necessary.

### 6. Check form consents

- **What it means.** Every form asks only for what it needs, says what happens with it, and takes consent only by a clear act.
- **Applies when** the product has a form: sign-in, sign-up, contact, newsletter, payment, upload.
- **Does not apply when** there is no form.
- **Produce.** Next to each form: one or two sentences on what is stored and a link to the privacy policy. No box is ticked beforehand. Consent to something optional (a newsletter) is separate from the thing the person came for.
- **Check.** List every form with its fields and the text beside it. Submit each one and compare what was sent with what the text says.

### 7. Collect only needed data

- **What it means.** The product stores and sends the least that does the job.
- **Applies** to every product.
- **Produce.** For every field of every table and every key in the browser: the function that needs it. What has no function is removed. What can stay in the browser stays there. The product works without an account wherever that is possible.
- **Check.** The audit's tables have no row without a purpose. A request in the browser's network view carries no field the server does not need.

### 8. Audit third-party SDKs

- **What it means.** Every piece of foreign code and every foreign server the visitor's browser talks to is known, wanted and written down.
- **Applies** to every product with a dependency or an external service.
- **Produce.** A table of the dependencies that run in the browser (name, what it is for, whether it contacts a server by itself) and a table of every third party (who, what they receive, where they are). Fonts, scripts and pictures are served by the product itself unless the owner decided otherwise. A dependency that is installed and not used is removed.
- **Check.** Load every page with the browser's network view open: every host in the list is in the table. Search the code for analytics and advertising names. Run the dependency audit of the stack.

### 9. Remove dark patterns

- **What it means.** Nothing in the interface pushes a person into a choice they would not make with clear information.
- **Applies** to every product with an interface.
- **Produce.** Nothing new. Remove what is found: boxes ticked beforehand, a "no" that is harder to find than the "yes", countdowns and false scarcity, wording that shames a refusal, an account or an email address demanded for something that works without, a cancellation that is harder than the sign-up, costs that appear late.
- **Check.** Walk through every decision the product asks for (sign-in, consent, payment, cancellation, deletion) and note for each: both options are equally visible, the wording is neutral, declining loses nothing that was promised.

### 10. No hidden fees

- **What it means.** The full price is known before a person commits.
- **Applies when** anything is sold. When nothing is sold, the point applies in one sentence: the product says that it is free, and what "free" covers.
- **Produce.** When something is sold: the total price with taxes and recurring charges, shown before the purchase. When nothing is sold: the statement that every feature is free, if that is true, or which are not.
- **Check.** Go through a purchase to the last step and compare every amount with the first price shown. For a free product: search the code for payment code and paid switches; there are none.

### 11. Say what the product costs and what it tracks, in one line, where people see it

- **What it means.** A visitor learns the two things they most want to know without opening a legal page. This point came out of a real project: the owner asked for it after the first ten were answered.
- **Applies** to every public product.
- **Produce.** One short, true line on the first page and at the foot of every page, with a link to the privacy policy. For example: "Free, with every feature. No tracking, no advertising." Or: "9 a month after a free month. No advertising. Usage statistics only with your consent." The product manager writes it from the verdicts of points 5, 8 and 10, and the owner confirms it.
- **Check.** The line is visible on a phone without scrolling far and by day and by night. Every word of it is covered by the audit. When a verdict changes, the line changes in the same piece of work.

## Who is responsible, and how people reach them

Points 1 and 2 need a name and a contact, and many countries ask for a legal notice that identifies the provider of a public site. The intake asks for both early (question 6), because the answer is the owner's alone and is hard to take back once a page is indexed:

- The name that is published, and the contact address. A contact address made for the product keeps the owner's private mailbox out of public pages.
- Whether a postal address is published. Some laws expect one from sites that are run as a business or are not purely private. In Germany this is the Impressum (legal notice). The owner decides; a session never invents an address and never leaves one out silently. Where the owner publishes none, the page is not given a title that claims completeness, and the open risk is written into `docs/LAUNCH.md`.

## The record

`docs/LAUNCH.md` has one row per point: the verdict, the reason, what settles it (a page, a section, a test), and the date. Below the table it lists what stays open, each with a story. The release manager reads it before the first public release and after every change named above.

A verdict is never "not looked at". If a point could not be judged, it is open, the release question to the owner names it, and the owner decides whether the release waits.
