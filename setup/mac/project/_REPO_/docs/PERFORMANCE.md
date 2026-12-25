# <Project>: speed

How loading time is measured, what a release has to keep, and what each piece of speed work found and changed. The QA analyst (`/qa-analyst`, section "Speed") measures and keeps this file. The budgets of section 3 are requirements of `docs/spec/spec.md`; the rules for new code that keep them are in `docs/spec/design.md`, "Speed rules".

Written for the first time at the first release, as a baseline with budgets. Measured again whenever a change touches what pages load (the shared layout or header, a new page, a new dependency, anything a page computes on the server), after every release against the live address, and whenever somebody says the product feels slow.

Last measured: <date>, version <x>, commit <hash>, on <which machine, where it stands>.

## 1. In short

The state of the last piece of speed work, for a reader who stops here.

| # | Cause | What was done | What it gave |
| --- | --- | --- | --- |
| 1 | <What made it slow, in one sentence, with its number> | <The change, or "nothing: only the owner can change it, section 6"> | <Before and after, in bytes, requests or processor time> |

## 2. How it is measured, and what the numbers can say

### The method

The script: `<command>`. It opens <n> pages in a browser and reads, for every page:

- the time to the first byte, the first paint and the largest paint;
- the time the page blocks after its first paint (the part of every task beyond 50 ms, summed) and its longest task;
- the time until every control answers: the page has its main part, the scripts have run, and the main thread is free. This is the honest "can be used";
- the work of the main thread until that moment, in milliseconds of processor time. It is the one time here that does not grow when the machine is busy;
- the time from a click inside the app until the next page stands, for <the two or three clicks that matter most>;
- requests and bytes as they cross the line: in all, as script, as pictures, as fonts, pages fetched ahead, and what is not the site's own.

| | |
| --- | --- |
| Pages measured | <The list, among them the heaviest page and a page of plain text> |
| Profile "phone" | A window <390> pixels wide, the processor slowed <4> times, about <9> Mbit/s with <170> ms delay per request |
| Profile "computer" | Nothing slowed |
| Visits | Each page twice per run: a first visit with an empty cache, a second visit with the files of the first |
| Runs | The median of <5> runs |
| What is recorded with every table | The date and the time in UTC, the commit of each build, the machine and where it stands, how busy it was, the protocol in front of the server, the command |
| Where the raw tables are kept | <A folder in the repository, named by date> |

### What the numbers cannot say

Each of these was a wrong conclusion waiting to happen. Keep the rows that apply, and say for each how it was dealt with.

| Limit | What follows |
| --- | --- |
| **The machine is not where the users are.** | A time measured against the live address from a far-away machine is not what a user waits. What carries over: bytes, request counts, what is cached, how long a script runs. How long the server computes is taken from the hosting's own numbers. |
| **The machine is shared or busy.** | A time on the clock can differ by half from one minute to the next. Two builds are therefore never compared from two separate runs. The old build runs on one port and the new one on another, both built with the same settings, and the script measures them alternately, page by page and run by run. Differences in bytes, counts and processor time are solid. A difference in a time on the clock below about a fifth is not a finding. |
| **A local server may speak an older protocol than the live site.** | Over HTTP/1.1 the number of files decides the time; over HTTP/2 their size does. Put the protocol of the live site in front of both local servers, or the pair shows the wrong winner. |
| **The throttling is the browser's.** | A delay per request and a processor slowed by a factor are not a real phone on a real network. |
| **A headless browser paints in software.** | Nothing here says how smooth a picture or an animation is on a real device. For anything drawn by the graphics card only the bytes and the comparison between two builds mean something. |
| **A local pair has no network in front of it.** | It cannot show what a proxy or the hosting adds, and it cannot show a cold start of a server function, because a local server is always warm. Both are measured on the live address. |

## 3. Budgets

A release keeps these. They are requirements <numbers> of `docs/spec/spec.md`. Budgets are bytes and counts, which do not depend on the machine, so that a program can check them: `<command>` fails when one is broken. A time is a budget only as a comparison within a pair.

| Requirement | Budget | Now | The release before |
| --- | --- | --- | --- |
| <#>. What a page loads | <A page transfers at most <n> kB of script, <n> kB in all and <n> requests on a first visit, pages fetched ahead included. It loads nothing it does not use: <what only some visitors need> is loaded when it is needed.> | <Numbers, profile "phone"> | <Numbers> |
| <#>. Nothing is computed per visit that could be a finished file | <Which pages are static. A second visit transfers at most <n> kB.> | | |
| <#>. Files are kept | <How long the browser keeps files whose name changes with their content, and the others.> | | |
| <#>. A page at rest is at rest, and a release is not slower than the one before | <Nothing is drawn again and again off the screen. In a pair, no page takes more than <15> percent longer until every control answers, on the profile "phone", unless the reason is written here.> | | |

The budgets leave room above today's numbers on purpose: a new feature fits, a mistake does not.

## 4. Before and after

One block per measurement, newest first. A block names its two sides by version and commit.

### <Date>: version <a> against version <b>, local pair

Both builds with the same settings, on two ports of the same machine, with <protocol> in front of each, measured alternately from <time> to <time> UTC. "Before" is commit `<hash>`, "after" is commit `<hash>`. Median of <n> runs.

How to read it: transferred, script and requests are exact. Work is processor time and hardly depends on the machine. Paints and "every control answers" are times on the clock: compare the two sides of an arrow and nothing else.

**Phone, first visit** (before → after)

| Page | Transferred, kB | Script, kB | Requests | Work, ms | First paint, s | Largest paint, s | Blocked, ms | Every control answers, s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `<path>` | <n → n> | | | | | | | |

**Phone, second visit** (before → after)

| Page | Transferred, kB | Requests | Every control answers, s |
| --- | ---: | ---: | ---: |
| `<path>` | <n → n> | | |

**Computer, first visit:** <the same table, or the one line that it shows nothing the phone profile does not>.

### <Date>: the live address, version <x>

`<address>`, <time> UTC, from a machine in <where>. Section 2 says what that means for the times.

| Page | First byte, ms | First paint, s | Largest paint, s | Blocked, ms | Every control answers, s | Requests | Transferred, kB | Script, kB | Not the site's own |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `<path>` | | | | | | | | | <n requests, n kB, from which host> |

## 5. Root causes

One block per cause, the largest first. A cause is something that was measured, never a guess.

### Cause 1: <what, in one sentence>

- **What was seen:** <the number that showed it, and on which pages>.
- **How it was found:** <what was counted or taken apart: the files a page loads, the tasks of the main thread, the hosting's own timing>.
- **Since when:** <the version or commit that brought it in, and why nobody noticed>.
- **What was done:** <the change, with its commit>.
- **What it gave:** <before and after>.
- **What it cost:** <what got slower, later or more complicated because of the change, and how to take it back>.

### Examined, and not a cause

What was looked at and found fine, so that the next reader does not look again.

| What | Finding |
| --- | --- |
| <Fonts, pictures, the style sheet, pages fetched ahead, data shipped to the browser, the framework's own script> | <The numbers, and why it stays as it is> |

## 6. What remains, and who can change it

| What | What it costs | Why it was not done now | Who | Story |
| --- | --- | --- | --- | --- |
| <A setting of the proxy or the hosting that adds requests or script to every page> | <Requests, kB, milliseconds> | <A session cannot see or change it; switching it off would lose <what>> | The owner | <Key> |
| <Later work> | <What> | <Reason> | A session | <Key> |

A setting that trades protection for speed is a decision only the owner can take. The row says what switching it off would lose.

## 7. Not verified

Said plainly, with who can check each.

| Not verified | Why | Who can |
| --- | --- | --- |
| How fast a page is for a real user: a real phone, a real network, the users' country | The measurement compares two builds and counts bytes. It cannot say what a user waits. | <The owner with a phone, or a measuring service with a location there> |
| Smoothness of anything animated or drawn by the graphics card | Software rendering | <Who> |
| Other browsers | <Which engine the script drives> | <Who> |
| A cold start of a server function | <Measured, or not: when> | <Who> |
