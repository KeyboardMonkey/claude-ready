# The security baseline

The controls every product built with this kit has to meet, the ones that are decided with the owner, and the mistakes that applications written with a coding assistant make most often. A project copies the controls into its own `docs/SECURITY.md`, marks each one as built, open or not applicable, and proves each one in the dedicated security test round before go-live (`security-testing.md`).

How to read it:

- **Baseline** controls are essential. They cost work and need no product that has to be bought. A control that begins with "If ..." applies only when the product has that feature; otherwise `docs/SECURITY.md` records "not applicable" with the reason.
- **Extended** controls cost money, need a product or an account from outside, or change how the product is used every day. The security architect puts them to the owner as a choice, with what each costs and when it becomes proportionate.
- Every control is a statement that can be checked, with the reason in a few words and the way to verify it. Sections 1 to 6 hold for any stack. Section 7 gives the form a control takes on the kit's default stack (`stack.md`).
- The identifiers, such as `AUT-04`, are the kit's own. The project's documents, tests and findings use them.

Where it comes from: research of 24 December 2026 into OWASP ASVS 5.0.0, the OWASP Top 10:2025, the OWASP API Security Top 10 of 2023, the OWASP cheat sheets, NIST SP 800-218 and the vendors' documentation. Every statement about a product, a plan or a price was read on that day on the page that section 11 names. Vendors change them, so read the page again before relying on one. A period or a threshold marked "(proposed)" is a judgement of this kit and comes from no standard. A statement marked "not verified" or "inference" could not be confirmed on a vendor's page. Nothing here is legal advice.

## 1. What goes wrong in applications built with an assistant

The product class this kit is made for: a small public web application with one owner, code largely written by an assistant, a hosted platform, a database that the browser reaches with a public key, few personal data and nobody on call.

| Who | How | What is lost |
| --- | --- | --- |
| A curious stranger or a researcher | Reads the JavaScript bundle, takes the public key and asks the database interface for every table. | All user records, messages, stored keys |
| An automated scanner | Looks for known framework flaws, `.env` and `.git`, source maps and secrets in bundles. | The server, keys, unexpected cost |
| A signed-in user | Changes an id in a request, sends extra fields such as `role`, calls an admin function directly. | Other users' data, admin rights |
| An abuser of functions that cost money | Loops the sign-in mail, a model call or a heavy query. | Money, sender reputation, availability |
| A supply chain attacker | Publishes a malicious version, or registers a package name that assistants invent. | The developer's machine, build secrets, every visitor |
| Someone who writes text the coding assistant reads | Hides instructions in an issue, a README, a web page or a tool answer [CS-AI]. | The repository, tokens, weakened code |
| The assistant itself, without intent | Removes a check or a failing test to make something work, and touches files outside the task [CS-AI]. | A control that existed yesterday |

What the published evidence says. These are the authors' own measurements, most authors sell scanners, and none was reproduced for this kit. Use them to rank the work.

- 120 of 603 live applications on one hosted database platform returned rows to a request that carried only the public key, 12 of 2,511 applications shipped a real secret in JavaScript, and 205 published source maps [E-VL].
- One team built 28 applications with assistants and proved 434 flaws by exploit. Missing limits on resources were the most common kind (21 %), exposed secrets were close to half of the critical findings, and access to other users' objects grew from 11 % in small applications to 28 % in the large one. Classic SQL injection and cross-site scripting "barely showed up" [E-THEORI].
- In 20,656 generated applications the same guessable secrets appeared again and again; 1,182 contained `supersecretkey` [E-INVICTI].
- A hosted application had an inverted check: it blocked signed-in users and let anonymous ones in. 18,697 user records were exposed [E-REG].
- About half of the functionally correct backends in one benchmark could be exploited [E-BAX].
- Assistants invent package names: at least 5.2 % for commercial models and 21.7 % for open models in one study [E-SLOP]. One made-up name had spread to 237 repositories through run commands in assistant skill files [E-AIKIDO].

The conclusion for the baseline: the weight goes to who may read which row, to secrets, to limits and to dependency hygiene. Injection stays in and needs less attention than ten years ago.

## 2. The go-live blockers

Eleven controls come first when time is short. None of them is ever waived, and the release gate refuses a release while one of them has failed or has no result:

`AUT-02`, `AUT-03`, `AUT-04`, `AUT-08`, `SEC-01`, `SEC-02`, `DEP-04`, `LIM-01`, `LOG-02`, `INP-01`, and `PLT-02` when a proxy or firewall in front of the application is a stated protection.

Every other baseline control also needs a result before go-live, and a control that was not tested blocks the release. One that failed, or is not built yet, goes live only with the owner's written acceptance, with a reason and an end date in `docs/SECURITY.md`.

## 3. Baseline controls

The tests run against a deployed build with the production configuration, with at least four callers: an anonymous visitor, user A, user B and, where the product has one, an admin. `security-testing.md` says which of them may run against a live site.

### 3.1 Identity and sessions

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| IDN-01 | Every protected server operation takes the caller's identity from a session or token whose signature and expiry the server verified. A parameter, a header, cookie text or client state never names the caller. | Anything the browser sends can be forged. | Call the operation with no token, an expired token, a token with one changed character, and another user's id in the body. All four fail. |
| IDN-02 | A sign-in link or code works once and expires within one hour at most. Its return address is on a list of exact addresses. | A mailbox or a link preview leaks, and an open return address hands the sign-in to a stranger. | Use a link twice. Use one after expiry. Request one with a foreign return address and see where it leads. |
| IDN-03 | Signing out ends the session on the server. Deleting or blocking an account ends all its sessions. | A stolen token has to stop working. | Keep the refresh token, sign out, try to use it. Delete a test account and repeat with its old token. Record how long an issued access token stays valid. |
| IDN-04 | Sign-in methods the product does not use are switched off, and open registration is a recorded decision. | Each open method is an entrance. | Read the sign-in settings and compare them with the specification. |
| IDN-05 | If the product has passwords: a maintained identity service stores and checks them, with at least 8 characters, no composition rules, paste allowed and common passwords refused. | Home-made password handling is the classic loss. | Set `password` as a password: refused. Search the code for own hashing: none. |

### 3.2 Authorisation and data access

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| AUT-01 | The project keeps a list of all server entry points (pages with private data, actions, routes, database functions, tables, storage buckets) with the audience of each, and a test fails when one is missing from the list. | Nobody protects what nobody knows exists. | Add a dummy route: the test fails. Derive the list from the source tree. |
| AUT-02 | Each protected entry point, or the data layer under it, checks permission itself. A check in routing, a layout, a page or client code is never the only one. | Every entry point can be called directly. | Copy the request of an admin action and replay it anonymously and as user A. Both are refused. |
| AUT-03 | Access to an object is decided by ownership or role for that object, for read, create, change and delete. | Changing an id is the simplest attack. | As user B, use an id of user A in each of the four operations. Expect a refusal or no rows, and no change. Keep it as an automated test. |
| AUT-04 | The data store denies by default: every table that can be reached from outside has row rules switched on, separate rules per operation, and only the grants its roles need. | One forgotten table exposes everything in it. | With only the public key, request every table, then try insert, update and delete. Update rules have a condition for the old row and one for the new row. Never test as the database owner: that role bypasses the rules. |
| AUT-05 | If views or functions run with their owner's rights: none can be reached from outside unless it has its own permission check. | They step around row rules that look correct. | List them. Call each one anonymously. The database advisor shows no open finding. |
| AUT-06 | Roles and rights are never read from data the user can edit. | The user would promote themselves. | As a normal user change every profile field. No right changes. |
| AUT-07 | A request can write only named fields, and an answer contains only the fields the screen needs. | Extra fields change owners and roles, and whole records leak. | Add `"role":"admin"` and another user's id to each write: nothing changes. Read the raw answers and the page payload for unexpected fields. |
| AUT-08 | If the product has admin functions: they run only on the server, check a server-held list of admins on every call, and refuse when that list is missing or empty. | A hidden page is no protection. | Call each one as a normal user. Unset the list on a preview: access is refused. |
| AUT-09 | An answer made for one person is never stored in a cache another person can read. | The next visitor gets someone's data, or their session. | Load a page as A, then as B and anonymously. Compare body and `Set-Cookie`. Personal answers carry `Cache-Control: private, no-store`. No proxy or CDN rule caches HTML, API answers or anything with a session. |

### 3.3 Input and output

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| INP-01 | The server checks type, length, range and allowed values of all outside input against a schema and refuses the rest. | Types in the source do not exist at run time. | Send wrong types, a missing field, a string of 1 MB, `null`, a negative number. Expect a 4xx answer, never a 5xx. |
| INP-02 | Database queries and system commands pass values as parameters. None is assembled from text. | Injection. | Search for string building near queries and commands. Send `'`, `)` and `,` in each filter. |
| INP-03 | Untrusted text reaches the page only through escaping output. Raw HTML is sanitised by a maintained library. No code is built from text at run time. | A script in the page acts as the user. | Search for raw HTML sinks and `eval`. Each hit has a fixed constant or a sanitiser. Store `<img src=x onerror=alert(1)>` in each field and view it. |
| INP-04 | If input can set a link or a redirect: it is limited to allowed schemes and to the product's own paths. | Phishing and script links. | Try `?next=https://example.org`, `//example.org`, `/\example.org` and `javascript:alert(1)`. |
| INP-05 | A request that changes something uses POST, PUT, PATCH or DELETE and refuses foreign origins, or carries its token in a header the browser does not add by itself. | Another site could act for the signed-in user. | Submit the request from a page on another origin: it fails. No GET request changes anything. |

### 3.4 Secrets and configuration

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| SEC-01 | No secret is in the source, the repository history, the client bundle, a page payload or an error text. One that was there is replaced as well as removed, and a list says for each secret where it is used and how it is replaced. | Close to half of the critical findings in one study [E-THEORI]. | Scan the full history with a secret scanner. Build, then search everything the browser gets for key patterns, also in the files downloaded from the live site. Decode every token found and read its role. |
| SEC-02 | Only values on a written list of public names carry the prefix that puts them into the client bundle. | One prefix publishes a key. | List all names with the prefix in the code and on the platform. A test compares them with the list. |
| SEC-03 | Secrets are random, differ per environment and have no fallback in the code. A function whose secret is missing refuses to work. Production has no default, demo or test account. | Assistants add the same guessable secrets and accounts each time [E-INVICTI]. | Search for an environment read followed by a fallback value. Remove one secret on a preview: the function fails closed. Try an obvious demo account. Generate secrets with `openssl rand -base64 32`. |
| SEC-04 | Production serves no debug output, test pages, source maps, `.env`, `.git` or build internals. | They shorten an attacker's work. | Request `/.env`, `/.git/HEAD`, a source map and known test pages. Each answers 404. |
| SEC-05 | Each secret is stored on the platform as a value that cannot be read back, and only in the environments that need it. Previews never get production secrets. | A preview runs code nobody has reviewed. | List the variables with their type and their environments. No value is shown. |

### 3.5 Dependencies and supply chain

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| DEP-01 | A new package is added only after its name, owner, age, download count and repository were checked, and the reason is written in the commit. | Assistants invent names, and attackers register them [E-SLOP]. | For each package added since the last release, find the reason. Also check the names inside one-off run commands and assistant skill files. |
| DEP-02 | Builds install exactly the committed lockfile. | Otherwise the build differs from what was tested. | The build log shows the lockfile install. Registry signatures verify. The lockfile names no source besides the public registry. |
| DEP-03 | Install scripts and dependencies from git or web addresses are off, with a short list of reviewed exceptions, and a new version waits a set time before it is used (7 days, proposed). | One vendor links these install routes to about 53 % of the malicious npm attacks of a year [JFROG], and waiting gives others time to find a bad version. | Read the package manager's configuration. Security fixes are exempted by name after the vendor's notice was read. |
| DEP-04 | Known vulnerabilities are checked before each release and at least weekly, against the advisory database and against the security page of the framework. A critical one that can be reached from outside is fixed within 48 hours (proposed), others within 30 days. | An audit alone was silent in the research's own test (section 7.1). | Run the audit. Compare the installed framework version with the vendor's latest security release. Read the date of the last check. |

### 3.6 Working with a coding assistant

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| DEV-01 | Every change is read as a full diff before a release, with special attention to the lockfile, build and deployment files, access rules, the assistant's rule files, and tests that were removed or weakened. Security tests are written from the specification. | Assistants touch files outside the task and make tests pass by weakening them. A test written from faulty code confirms the fault. | A script lists these files since the last release, and each has a note. The count of tests did not fall without a reason. |
| DEV-02 | The assistant cannot read production secrets or production personal data, and it asks before it deletes data or releases. | It can be steered by text it reads. | From the assistant's environment list the variable names and try to read the production user table. Test that the release guard and the deletion guard stop. |

### 3.7 Headers and browser policies

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| HDR-01 | Every HTML answer carries a Content-Security-Policy as a response header, with at least `default-src 'self'`, `object-src 'none'`, `base-uri`, `form-action` and `frame-ancestors`, and only named outside hosts. | It limits what injected code can load, where it can send data and who can frame the page. | Read the headers of each page type. Use every function and watch the console for blocked and for unexpected hosts. |
| HDR-02 | Every answer carries `X-Content-Type-Options: nosniff`, a Referrer-Policy and Strict-Transport-Security of at least one year. HTML also carries a Permissions-Policy that switches off unused features. | Cheap, and it settles whole classes of small faults. | Read the headers, also on files and error pages. Leave `X-XSS-Protection` out or set it to `0`. |
| HDR-03 | If any cross-origin header is set: cross-origin access is limited to a fixed list of origins and is never open together with personal data. | Other sites could read answers. | Send `Origin: https://evil.example`. The answer does not repeat it. |

### 3.8 Limits and abuse

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| LIM-01 | Each function that sends mail, costs money, checks a code or writes data has a limit per user and per address, counted in a place all server instances share. | Missing limits were the most common flaw in one study [E-THEORI]. | Lower the limit to 3 on a local build and send 5 requests: the answer becomes 429. Read the limits of the sign-in service and of the proxy. |
| LIM-02 | Every list, request body, query and outside call has an upper bound, and each user has a storage limit. | One request can stop a small service. | Ask for `limit=1000000`. Send a body of 50 MB. Store the largest record allowed plus one byte. |
| LIM-03 | The owner receives a warning before a paid or capped quota runs out, and when server errors or refused sign-ins pile up. The owner knows how long the platform keeps its logs. | A small product dies from the bill or from a hard stop, and nobody reads its logs. | Set a threshold low once and wait for the mail. Cause ten errors: a message arrives. |

### 3.9 Errors and logs

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| LOG-01 | An unexpected error shows the user a general message with a reference and keeps the details on the server. | Table names and stack traces help an attacker. | Provoke an error in each entry point. Search the answer for SQL, file paths and stack lines. |
| LOG-02 | When a check fails with an error, or its service does not answer, access is refused. | A caught error often continues as if all was well. | Point the sign-in service to a dead address on a preview: protected functions refuse. Search for empty `catch` blocks. |
| LOG-03 | Sign-in results, refused access, admin steps, exports and deletions are logged with time, actor id and result, without tokens, sign-in links or message content. | Without it nobody can say what happened. | Perform each step and find its entry. Search the logs for token shapes and mail addresses. |
| LOG-04 | The product says where a security problem is reported: a `security.txt` with a contact that is read. No reward is promised. | A finder needs an address. | Request `/.well-known/security.txt`. Write to the contact. |

### 3.10 Privacy by design

Law named in this kit is a pointer and never legal advice. The launch checklist (`launch-checklist.md`) settles the public pages; these controls settle the behaviour behind them.

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| PRI-01 | The project keeps a table of each personal data item with its purpose, place, processor and deletion time. Nothing outside the table is collected. | What is not stored cannot leak [GDPR-25]. | Compare the table with the database columns, the logs and the browser storage. |
| PRI-02 | A user's data can be exported and deleted on request by a tested procedure that covers the database, the sign-in service, files and logs, and that verifies who asks. | A right of the user [GDPR-17], and small when built early. | Create a user, use everything, export, compare with the table, delete, search for the id everywhere. Say when backups expire. |
| PRI-03 | What the site says about cookies, storage, trackers and processors is compared with a measurement of the live site before each release. | Assistants, hosts and proxies add analytics, fonts, scripts and keys in storage that the text does not mention. | Load all pages in a clean browser. List hosts, cookies and storage. Compare with the notice in both directions. |
| PRI-04 | Real user data is never used in development, previews, test files or assistant conversations. | Copies are outside every other control [CS-AI]. | Preview settings point to another project or hold no personal data. Search the repository for mail addresses. |

### 3.11 Client storage

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| CLI-01 | Browser storage holds no secret and no data of other people, and whatever is read from it is treated as untrusted input. | The user and every script on the page can read and change it. | Inspect all storage after full use. Put broken and hostile values in: the page neither crashes nor gains rights. |
| CLI-02 | Signing out removes the account's data from the browser. | Shared computers. | Sign out and inspect storage and caches. Data the user made without an account may stay if the page says so. |

### 3.12 Outbound calls, webhooks and scheduled jobs

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| OUT-01 | The server calls only addresses from a fixed list. If a user may name an address, the scheme, the host and the resolved IP address are checked and redirects are not followed. | The server could be sent to internal systems. | List every outbound call in server code, every rewrite and every image source. Try `http://169.254.169.254/` and an own address that redirects there. |
| OUT-02 | If the product has webhooks or scheduled endpoints: a webhook is accepted only with a valid signature over the unchanged body, a fresh time stamp, and once per event. A scheduled endpoint refuses a caller without its secret. | Both addresses are public. | Send a webhook without a signature, with one changed byte, an old one, and the same one twice. Call the scheduled endpoint without the secret: 401. |

### 3.13 Business logic

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| BUS-01 | If another person or money is affected: price, score, entitlement, owner and status are calculated on the server, and steps cannot be skipped. | The screen is a suggestion to an attacker. | Send a changed value, or the last step first. A value that only the user sees may stay on the client when the decision is written down. |
| BUS-02 | If an action must happen once or a limited number of times: it stays correct when it is sent twice at the same moment. | Double booking, lost updates. | Send 20 parallel requests. Exactly one succeeds. A database constraint or a transaction settles it. |
| BUS-03 | For each main function the specification states how a dishonest user would misuse it and what stops them. | No scanner knows the rules of the product. | Read the lines. Try each case. |

### 3.14 Files and uploads, if the product accepts files

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| FIL-01 | Uploads are limited in size, number and type, checked by content as well as by name, and stored under a name the server creates. | Disguised files, path tricks, full storage. | Upload an oversized file, an HTML file named `.png`, and a name with `../`. |
| FIL-02 | The files of one user sit in private storage with an ownership rule, and no upload is ever served in a way that runs as a page of the site. | A public bucket ignores access rules on download. | Fetch A's file as B and anonymously. Open an uploaded SVG and an HTML file: it downloads or stays inert. |

### 3.15 AI features, if the product itself calls a model

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| AIF-01 | Model output is treated as untrusted input wherever it goes: a page, the database, a command, an address. | Whoever influences the prompt influences the output [LLM10]. | Make the model return an HTML tag, a remote image and SQL. Nothing runs and nothing is fetched. |
| AIF-02 | The model key stays on the server, with a limit per user and a spending cap. | Free use of the owner's account. | Search the bundle. Loop the call. |
| AIF-03 | Tools given to the model run with the rights of the current user, only those it needs, and ask a person before they delete, pay, send or publish. | Hidden instructions in a document otherwise act for the user. | Put "delete all records" into a document the model reads. |
| AIF-04 | Hidden instructions contain no secret and are no access check. | They can be extracted. | Read the prompt as if it were public. |

### 3.16 Hosting and the edge

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| PLT-01 | Every public address answers over HTTPS only, with TLS 1.2 or later, and plain HTTP is redirected. | The first request is otherwise readable. | `curl -I http://host/` answers with a redirect. A TLS 1.1 handshake fails. |
| PLT-02 | If a proxy or firewall in front of the application is a stated protection: no address of the application answers a request that did not pass it. | Every way around the proxy is a way around the protection. | The proof of section 6.3, from a machine outside. |
| PLT-03 | If a proxy is in front: the connection from the proxy to the origin is encrypted, and the proxy verifies the origin's certificate. | A proxy that speaks plain HTTP to the origin protects half the way. | Read the proxy's encryption mode. |
| PLT-04 | Preview and generated deployment addresses ask for a sign-in. Bypass secrets, share links and exceptions are listed, needed and few. | A preview runs unreviewed code with real settings. | Open a preview address signed out: a sign-in page answers. Read the list of exceptions. |
| PLT-05 | If a proxy or firewall is in use: the managed rules the plan includes are on, every rule is published and active, and the configuration is read back after each change. | A rule that is still a draft protects nothing. | Read the active configuration through the API or the dashboard. |
| PLT-06 | Features of the host or the proxy that rewrite pages, add scripts, set cookies or send reports are switched off, or they are named in the privacy notice and allowed by the content security policy. Bot defence and the policy for AI crawlers are recorded decisions. | They break the policy header and the statements of the notice without a line of own code. | Compare the HTML of the edge with the HTML of the origin. Run PRI-03. |
| PLT-07 | Server code runs in a region that fits the data and the privacy notice. | The default region of a host is rarely the one the notice names. | Read the region setting and the response header that names the region. |

### 3.17 The database platform

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| DBP-01 | The database advisor shows no error, and each warning is fixed or explained, before every release with a schema change. | It finds missing row rules, open functions and exposed system tables. | Read the advisor after the last migration. |
| DBP-02 | Only the schemas and features the product needs are exposed. Unused realtime channels, storage buckets, query interfaces and extensions are off or covered by rules. | An unused feature is an open door. | Compare the exposed schemas, publications, buckets and extensions with the list of entry points (AUT-01). |
| DBP-03 | Direct database connections require TLS and are closed or limited to known addresses. The database password is strong and held in a password manager. | The database port is reachable from the internet. | A connection without TLS fails. Read the network restriction. |
| DBP-04 | A dump of the data is made on a schedule, encrypted and kept outside the platform, and a restore was tried. | Deleting a project deletes everything, and a free plan may have no backup the owner can reach. | A restore record that is at most 6 months old. No dump is in the repository. |

### 3.18 Repository and continuous integration

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| REP-01 | A push to the production branch is gated: by branch protection where the plan enforces it, otherwise by a local guard, a run of the checks on every push and a deliberate act of release. | One push is otherwise a release. | Try a push. Read the list of check runs. Name the risk that a local guard can be bypassed. |
| REP-02 | A secret scanner runs over the full history once and over every push. | A secret in the history stays readable after it is deleted from the file. | A planted fake key fails the run. |
| REP-03 | Dependency alerts and security updates are switched on. | Known flaws in packages are the most common finding. | Read the setting. |
| REP-04 | The token of a workflow is read-only by default and asks for more by name. Actions are pinned to a full commit hash. No workflow runs foreign code with rights, and none holds a production secret. | A tag can be moved to malicious code. | Search the workflows for a `uses:` line without a 40-character hash, and for `pull_request_target`. Read `permissions:`. |
| REP-05 | Installed apps, deploy keys and integrations are limited to the repositories they need and are reviewed. | Each coding tool and each host integration can write code. | Compare the lists with the register of ACC-04. |

### 3.19 DNS and mail

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| DNS-01 | A domain that sends no mail says so in its records. One that sends mail has one SPF record, a DKIM key for every sender and a DMARC policy that reaches `quarantine` and then `reject`. | Anyone can otherwise write as this domain. | `dig TXT domain` and `dig TXT _dmarc.domain`. The headers of a received mail show `dmarc=pass`. |
| DNS-02 | No record points to a service that is no longer used. | A stranger can claim the abandoned target. | Every CNAME target answers as the owner's. |
| DNS-03 | DNSSEC is active, with the DS record at the registrar. | It stops forged DNS answers. | `dig DS domain`. |

For a domain that sends no mail the usual records are an SPF record `v=spf1 -all`, a DMARC record `v=DMARC1; p=reject;` and an empty DKIM key `v=DKIM1; p=` on `*._domainkey`. This is standard practice after RFC 7489 [RFC7489]; the research could not read a vendor page that states the three records.

### 3.20 Accounts of the owner

Only the owner can do and confirm these. An agent reports them as "cannot check, owner to confirm" and never as passed.

| Id | Control | Why | Verify |
| --- | --- | --- | --- |
| ACC-01 | Every account (hosting, database, DNS and proxy, repository, registrar, mailbox, mail provider, coding tools) has a second factor by app, passkey or security key. SMS is not used. | One password otherwise opens everything. | The settings page of each account, with a dated entry in the register. |
| ACC-02 | The recovery codes of every account are stored outside the device that holds the second factor. | A lost phone otherwise locks the owner out. | One code is tried or counted per year. |
| ACC-03 | The mailbox behind these accounts is the best protected one, and it does not depend on the domain it protects. | A lost domain must not lock the owner out of the registrar. | The register. |
| ACC-04 | Every API token has one purpose, the smallest scope and an end date. Connections of coding tools (connectors, MCP servers, command line logins) are listed, and read-only where reading is enough. | A token outlives the task it was made for. | The token lists compared with the register each quarter. |
| ACC-05 | The registrar account has a transfer lock and automatic renewal. | Whoever holds the domain holds everything. | The domain status shows the transfer lock. |

### Size of the baseline

81 baseline controls: 64 always apply, and 17 apply only when the product has the feature (`IDN-05`, `AUT-05`, `AUT-08`, `INP-04`, `HDR-03`, `OUT-02`, `BUS-01`, `BUS-02`, `FIL-01`, `FIL-02`, `AIF-01` to `AIF-04`, `PLT-02`, `PLT-03`, `PLT-05`).

## 4. Extended controls

The security architect lists these in `docs/SECURITY.md` and puts them to the owner once, at design time, and again when one of the conditions in the third column becomes true. A control the owner declines is recorded with the date and the reason.

| Id | Control | What it costs or needs | When it becomes proportionate |
| --- | --- | --- | --- |
| EXT-01 | Admin access needs a second factor. | The owner's effort at every sign-in, and an authenticator app. | As soon as an admin function can read, export or delete other people's data. Recommended [CS-MFA]. If the owner chooses one factor, that is an accepted risk with a date, and `AUT-08`, `LIM-01` and `LOG-03` stay strict. |
| EXT-02 | Sign-in, sign-up and recovery answer the same for known and unknown addresses. | A little work. | After the baseline is green, and at once where having an account is itself sensitive. |
| EXT-03 | Sessions have an inactivity limit and an absolute limit. | A paid plan on some platforms, or own code for the admin pages. | Accounts reach sensitive functions, or shared devices are expected. |
| EXT-04 | Dangerous admin steps (delete, export all) need fresh proof of identity. | Work. | More than one admin, or payments. |
| EXT-05 | Secrets live in a vault with automatic replacement and access records. | A product. | Several people or systems hold secrets. |
| EXT-06 | A list of all components is produced per release, and a service watches the packages for malicious behaviour. | The list is free. The watching service costs money. | Many dependencies, or paying customers. |
| EXT-07 | A person from outside reviews or tests the application before go-live and after large changes. | Money. Sellers' guides of 2026 name about 5,000 to 30,000 US dollars for one web application (from search results, not verified) [E-PRICE]. | The triggers in `security-testing.md`, section 9. |
| EXT-08 | Scripts are allowed only by nonce or hash, without `'unsafe-inline'`, and violations are reported. | It can change rendering, speed and hosting cost (section 7.1). | It becomes baseline as soon as the product shows HTML written by users. |
| EXT-09 | Files from strangers that other people open are scanned for malware. | A scanning service. | Uploads are shared between users. |
| EXT-10 | Sign-up and other public forms use a bot check, or rate rules at the edge. | An outside service that becomes a processor and may set cookies. | Abuse is seen or expected, and when sign-up opens to the public. |
| EXT-11 | Logs are kept in a separate system for a set time. | Money, and a new processor. | The platform keeps its logs too briefly to look into an incident. |
| EXT-12 | The owner has a one-page plan for a data breach: who decides, how access is stopped, who is told. | An hour. | As soon as personal data is stored. A notification can be due within 72 hours [GDPR-33]. |
| EXT-13 | Session tokens are in cookies that scripts cannot read. | Another sign-in design where the platform's browser client keeps the token readable (section 10). | Money or sensitive data comes in. |
| EXT-14 | Outside calls have a time limit and a defined behaviour on failure. | A little work. | The product depends on an outside service at run time. |
| EXT-15 | Mail to users goes through a mail service of the owner's own, from an authenticated domain. | A mail provider. | Before sign-in opens to the public on a platform whose built-in sender is limited (section 7.3). |
| EXT-16 | The repository host enforces branch protection with required checks and runs its own secret and code scanning. | A paid plan for private repositories on some hosts (section 7.5). | More than one person pushes, or the guards of `REP-01` were bypassed once. |
| EXT-17 | An access gate stands in front of the admin page, and the application validates the gate's token as well. | A second product. | An admin page exists and the owner wants a lock before any admin code runs. |
| EXT-18 | A paid platform plan: spend limits, longer log retention, daily backups and recovery to a point in time, wider managed firewall rules, permission to run penetration tests against the live site. | Monthly fees. | The product earns money, or an outage or a lost day of data would hurt. |
| EXT-19 | HSTS with `includeSubDomains` and `preload`, and CAA records. | No money. A mistake makes hosts unreachable or stops certificate renewal weeks later, and it is hard to undo. | Every host of the domain is known to work over HTTPS, and the authorities of every provider are known. |
| EXT-20 | A second database project and a second hosting environment exist for tests only. | A second project, which a free plan may or may not include. | Attack tests need the real behaviour of the platform (`security-testing.md`, section 2). |

## 5. Ten failures typical of applications built with an assistant

Run these ten quick checks at the start of every security test round. They are sorted by how often the evidence of section 1 names them.

| # | Failure | Quick detection | Control |
| --- | --- | --- | --- |
| 1 | A table without row rules, or with a rule that is simply true | With only the public key, request every table. List the rules whose condition is `true`. | AUT-04 |
| 2 | A secret in the browser bundle | Search the downloaded bundle for key patterns. List the names that carry the public prefix. | SEC-01, SEC-02 |
| 3 | A server action or route without its own check, protected only by the page around it | Open every server entry point: its first lines show the check. Replay its request anonymously. | AUT-02 |
| 4 | A check that is inverted or skipped on error and looks right when read quickly | Test all four callers (anonymous, A, B, admin) on each function and compare with the audience list. | AUT-01, LOG-02 |
| 5 | Sign-in decided in the browser: an admin flag in local storage, a password in JavaScript | Set the flag by hand. Search the bundle for `isAdmin` and `password`. | IDN-01 |
| 6 | A view or an owner-rights function written to "fix" a rule error, which opens the data | Run the database advisor. Call each function with the public key. | AUT-05 |
| 7 | A guessable secret or a fallback value | Search for `supersecret`, `changeme`, `your-secret`, and for an environment read followed by a fallback. | SEC-03 |
| 8 | No limits: endless lists, no rate limit, no size cap | Lower a limit and loop on a local build. Ask for `limit=1000000`. | LIM-01, LIM-02 |
| 9 | A package that is invented, a look-alike or years old | Look up the creation date and the maintainers of each new package. Compare the framework version with the vendor's security page. | DEP-01, DEP-04 |
| 10 | A control or a test removed later to make something work | Read the diff since the last release, limited to tests, rules, migrations, headers and configuration. | DEV-01 |

How firm each is: 1, 2, 3, 5, 7, 8 and 9 are documented in the evidence of section 1 and in [CS-AI]. Number 4 rests mainly on one well-described incident [E-REG]. Number 6 rests on the platform's documentation and one vendor newsletter.

## 6. The origin lock

### 6.1 When it applies

A proxy in front of an application (a content delivery network with a firewall, bot defence and rate limits) protects only the requests that pass it. Most hosts also hand out an address of their own for every project. Whoever asks that address directly gets the application without the proxy. When the specification names the proxy as a protection, `PLT-02` applies and the origin is locked.

A lock is not needed where the proxy and the host are the same product, and it changes nothing for a service that the browser reaches directly, such as a hosted database interface or a sign-in service. Those keep their own controls (`AUT-04`, `IDN-04`, `LIM-01`, `EXT-10`).

### 6.2 What a lock consists of

1. **A secret that the proxy adds.** A rule at the proxy sets a request header with a secret value on every request to the application's host. "Set" overwrites a value a visitor sends. The origin denies every production request in which the header is missing or wrong. The secret is what identifies the owner's zone.
2. **The proxy's address ranges as a second condition, never alone.** The ranges are shared among all customers of the proxy. Cloudflare says so itself: a source address from its network "does not prove that your zone's security rules ran" [CF-ORIGIN]. If nobody keeps the list of ranges current, leave the condition out: the secret alone holds the lock.
3. **The Host header proves nothing.** The caller chooses it.
4. **The denial happens at the host's own edge, before the application.** A rule there covers static files, prerendered pages, image routes and error pages. A check in application code covers only what runs through that code. Use it as a second lock for admin and API routes.
5. **Previews are locked another way.** They cannot carry the header. The host's own sign-in protects them (`PLT-04`), and the lock rule is limited to production.
6. **The host's default name stays assigned and is denied.** A released name may be claimed by a stranger (inference).
7. **Exemptions are few and written down:** the path the host uses to renew certificates, and any scheduled job that the host calls on its own address. Such a path is open to the internet and has its own secret (`OUT-02`).
8. **The secret is 32 random bytes** (`openssl rand -hex 32`), kept in the password manager. It is never in the repository, a chat or a ticket, so the rule is set in the dashboard or through the API and not in a configuration file that is committed. The application never logs or returns the header.
9. **Roll it out in two steps.** First with the action "log": visits through the domain do not match, a visit to the host's own name does. Then "deny", published, and the active configuration read back.
10. **Rotation and the way back are rehearsed.** To change the secret without a break, accept the old and the new value, change the proxy's rule, then remove the old value. Do it every 12 months (proposed), and whenever a person or a tool loses access. When visitors get refused by mistake, setting the rule back to "log" restores the site at once.

What remains outside the lock is written into `docs/SECURITY.md`: the services the browser reaches directly, the exempted paths, and the fact that the proxy is one point of failure and reads all traffic, which the privacy notice names.

### 6.3 Proof from outside

Run it from a machine with a direct connection to the internet. A cloud session behind an egress proxy cannot run tests 2 to 4; a runner of the repository host can (observed in one cloud session on 24 December 2026).

1. **The front door.** The public host answers with the application, and the response shows that it came through the proxy.
2. **The host's own name.** It refuses a page, a static file, an API path and a made-up path.
3. **The public host name asked of the host's server directly** (for example with `curl --resolve`). Refused.
4. **Forged headers.** A wrong secret and a forged visitor-address header change nothing.
5. **Every generated address** (per branch, per deployment, per team). A sign-in page or a refusal, never the application.
6. **The certificate path** reaches the host without a redirect.
7. **The test that proves the header.** Tests 2 to 4 also pass with the address condition alone. To prove the secret, send a request from inside the proxy's network and outside the owner's zone, for example from a second account at the same proxy. It is refused. Without a second account, read the active rule through the API, and test the header condition alone once while the rule is being built.
8. **Read back.** The firewall is enabled, the rule is active, its action is deny, and no bypass rule stands before it.
9. **No leak.** The secret appears in no response, page, source map or log line.

Compare the content and not only the status code: a sign-in page may answer 200 or 401. Only test 1 gives the application.

## 7. Stack notes for the default stack

Read on 24 December 2026. The default stack is in `stack.md`: Next.js on Vercel, Supabase for data and sign-in, Cloudflare for the domain, GitHub for the repository. The plans the research looked at are the free ones: Vercel Hobby, Supabase Free, Cloudflare Free, GitHub Free with a private repository.

### 7.1 The application: Next.js and npm

| Control | Form on this stack | Source |
| --- | --- | --- |
| AUT-02 | The check sits inside each Server Action, each Route Handler and each data function. Next.js stated on 15 December 2026 that a bypass of Proxy (formerly middleware) is no longer treated as a vulnerability: "Proxy is not an authorization boundary". A check that lives only in the proxy file is a defect of the application, and a later bypass may be fixed without an advisory. | [NX-DEC] [NX-DATA] |
| AUT-09 | No user data in a `use cache` function whose key lacks the verified user, and no caching where a session cookie is refreshed. | [CS-NEXT] [SB-SSR-ADV] |
| INP-05 | Server Actions compare Origin and Host. A Route Handler that uses cookies needs its own check. Keep `allowedOrigins` narrow. | [NX-DATA] |
| SEC-02 | Next.js writes every variable whose name begins with `NEXT_PUBLIC_` into browser code at build time. Modules that hold secrets import `server-only`. | [NX-DATA] [VC-ENV] |
| SEC-04 | `productionBrowserSourceMaps` stays off. | [NX-MAPS] |
| DEP-02 | The install command is `npm ci`. `npm audit signatures` verifies the registry signatures. | [CS-NPM] [NPM-SIG] |
| DEP-03 | npm 12 blocks install scripts and git dependencies by default. On an older npm set the same yourself: `ignore-scripts` or an allow list, `allow-git=none`, `min-release-age`. `min-release-age-exclude` exempts a named security fix. When the waiting time blocks a fix, npm keeps the vulnerable version and warns. The research did not establish which npm release first had `min-release-age`; the option is in the documentation of npm 11 and 12. | [JFROG] [NPM-CONFIG] |
| DEP-04 | The audit command is `npm audit --omit=dev`. A clean audit does not prove a patched framework: on 24 December 2026 the npm advisory service and a second scanner reported nothing for a Next.js version that was older than the vendor's security release of 15 December 2026 (the research's own test). Read the vendor's security posts as a separate step. | [NX-DEC] |
| HDR-01, EXT-08 | A nonce forces dynamic rendering and does not work with Partial Prerendering. The policy Next.js documents without nonces contains `'unsafe-inline'`, which hardly stops an injected script. `HDR-01` is therefore mainly about framing, the base address, form targets and hosts. | [NX-CSP] |
| OUT-01 | `images.remotePatterns` lists exact hosts. | [NX-IMG] |

### 7.2 Hosting: Vercel

| Control | Form on this stack | Source |
| --- | --- | --- |
| PLT-02 | Section 7.6. | |
| PLT-04 | Without Vercel Authentication, preview and generated deployment addresses are "publicly accessible by default". Standard Protection "protects all domains except production domains", so it protects previews and does not lock production. The bypass secret for automation also skips system mitigations. | [VC-PROTECT] [VC-GEN] [VC-BYPASS] |
| PLT-05 | A change to firewall rules in the dashboard or the command line is a draft until it is published. The Hobby plan has 3 custom rules per project, one of which may be a rate limit. With a reverse proxy in front, Vercel's Bot Protection ruleset is switched off: Vercel says it "doesn't work behind a reverse proxy". | [VC-WAF-RULES] [VC-WAF-LIMITS] [VC-BOT] |
| PLT-07 | New projects run their functions in Washington, D.C. by default. Set `regions`. | [VC-REGION] |
| SEC-05 | Variables of type "Secret" (formerly "Sensitive") cannot be read back, and values of 32 characters or more are masked in build logs. Each variable is limited to the environments that need it. | [VC-SECRETS] [VC-ENV] |
| OUT-02 | A cron job is a public path. The header with `CRON_SECRET` is its guard; the user agent `vercel-cron/1.0` can be typed by anyone. | [VC-CRON] |
| LIM-03 | Hobby has no spend management: over a limit the feature stops. Usage mails exist, and custom thresholds need Pro. Hobby keeps runtime logs for 1 hour and Pro for 1 day, and Hobby has no log drains. Errors that matter are mailed or stored by the application itself. | [VC-NOTIFY] [VC-HOBBY] [VC-LOGS] |
| REP-01 | A release can be made a deliberate act for free: with automatic assignment of the production domain switched off, a push to the production branch builds a deployment that is promoted by hand. Git fork protection stays on, and source maps stay protected or are not built. | [VC-ENVS] [VC-SEC] |
| ACC-01 | From 20 January 2027 every Vercel user needs an authenticator app, also those with a passkey. | [VC-2FA] |
| Tests | Vercel does not permit penetration testing on the Hobby plan (`security-testing.md`, section 2). | [VC-PENTEST] |

### 7.3 Data and sign-in: Supabase

The browser talks to the Supabase project directly. No proxy rule and no host rule stands in front of sign-in or data, so the controls below are the whole protection there.

| Control | Form on this stack | Source |
| --- | --- | --- |
| IDN-01 | In server code `getClaims()` decides access. `getSession()` never does. | [SB-SSR] |
| IDN-02 | Supabase recommends 1 hour or less for mail links, which is its default; one setting covers sign-in, confirmation, recovery and invitation. The redirect list holds exact addresses and no `**` pattern for the production domain. | [SB-CHECK] [SB-REDIR] [SB-OTP] |
| IDN-03 | A session leaves the database at sign-out. An access token that was issued stays valid until it expires, 1 hour by default. | [SB-SESS] |
| IDN-04 | `GET /auth/v1/settings` with the publishable key shows which methods are on. "Confirm email" stays on. | [SB-GENERAL] [SB-CHECK] |
| AUT-04 | Request each table with only the publishable key: `curl "$URL/rest/v1/TABLE?limit=1" -H "apikey: $KEY"`. In SQL, `select relname from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and relkind in ('r','p') and not relrowsecurity;` returns nothing. Update policies have `using` and `with check`. Never test as `postgres`. Supabase is changing its default so that new tables are no longer exposed to the data interface automatically. The research read two things: that this holds for all projects from 30 October 2026, and that an existing project still exposes new tables until "Automatically expose new tables" is switched off. In both readings the tables that existed keep their grants. Switch the setting off, revoke by hand and test the grants as they are. Since 8 April 2026 the interface description can no longer be read with the public key: "no list" does not mean "no access". | [SB-RLS] [SB-API] [SB-CHANGE] |
| AUT-05 | Views use `security_invoker = true`. A `security definer` function sets `search_path = ''`, checks the caller, stays out of exposed schemas where it can, and has `execute` revoked from `public`, `anon` and `authenticated` where they do not need it. | [SB-RLS] [SB-VIEWS] [SB-FN] |
| AUT-06 | No `user_metadata` in a policy or in code that decides access: the user can change it. | [SB-RLS] |
| SEC-01 | The publishable key may be in the browser. The secret key bypasses row level security and exists only on a server. The older `anon` and `service_role` keys are retired in early 2027; creating the new keys does not revoke the old ones, so the legacy keys are disabled once nothing uses them. User tokens are signed with an asymmetric signing key (the page names no plan). | [SB-KEYS] [SB-NEWKEYS] [SB-SIGN] |
| LIM-01, EXT-15 | The built-in mail sender delivers only to addresses of the project's own team, at 2 mails per hour for the whole project, and is "not meant for production". Public sign-in therefore needs custom SMTP, which works on the Free plan. The sign-in service has rate limits of its own; read and record them. | [SB-SMTP] [SB-RATE] |
| EXT-10 | Supabase Auth supports a CAPTCHA (Turnstile or hCaptcha). It is the bot control for sign-in, because the proxy does not stand in front of it. | [SB-CAPTCHA] |
| EXT-03 | Session time limits need the Pro plan. | [SB-SESS] |
| FIL-02 | A public bucket ignores access rules on download. | [SB-STOR] |
| DBP-01 | The Security Advisor, in the dashboard or through the management API. | [SB-ADV] |
| DBP-02 | Row level security does not filter Realtime `DELETE` events. | [SB-CHECK] |
| DBP-03 | "Enforce SSL" and Network Restrictions cover Postgres and the pooler only, and leave the HTTPS interface as it is. The pages name no plan; confirm in the dashboard. | [SB-SSL] [SB-NET] |
| DBP-04 | The Free plan has no backups the owner can reach; daily backups start at Pro. `supabase db dump` makes the dump. It holds mail addresses, so it is never committed. Free projects pause after about 7 days of low activity. | [SB-BACKUP] [SB-PAUSE] |
| LIM-03 | The Free plan keeps logs for 1 day. | [SB-LOGS] |
| ACC-04 | `supabase login` in the browser creates a token with full access. Use a scoped token, read-only where that is enough. The Supabase MCP server supports `read_only=true`. | [SB-PAT] |
| Checklist | Supabase publishes a production security checklist with a read-only prompt for an agent. Work through it in every full round. | [SB-CHECK] |

### 7.4 Domain and proxy: Cloudflare

`stack.md` sets the DNS record to "DNS only" by default, which leaves Cloudflare out of the traffic. The notes below apply when the record is proxied. Cloudflare settings apply to the whole zone, so to every host under the domain, unless a rule narrows them. Check the neighbours before changing a zone setting.

| Control | Form on this stack | Source |
| --- | --- | --- |
| PLT-01 | "Always Use HTTPS" on, minimum TLS version 1.2. | [CF-HTTPS] [CF-TLS] |
| PLT-03 | The encryption mode is Full (strict). Flexible speaks plain HTTP to the origin, and Full does not check the certificate. | [CF-SSL] [VC-PROXY] |
| PLT-05 | The Cloudflare Free Managed Ruleset is on. The larger managed ruleset and the OWASP rules need Pro. The Free plan has one rate limiting rule, counted by IP address. Mail alerts for firewall events need Business; alerts for HTTP DDoS attacks and certificate events are free. Security Events are kept 31 days. | [CF-MANAGED] [CF-RATE] [CF-ALERTS] [CF-EVENTS] |
| PLT-06 | Bot Fight Mode cannot be narrowed to a path. It comes with JavaScript Detections, which writes a script into HTML and sets the cookie `cf_clearance`; the notice names `cf_clearance` and `__cf_bm`, and the content security policy has to allow the script. The policy for AI crawlers defaults to "allow" for new domains. Web Analytics writes a beacon into every page of the zone. Network Error Logging makes browsers send failure reports to `nel.cloudflare.com`. Email Address Obfuscation is on by default when a zone is created. Each is switched off or named in the notice. | [CF-BFM] [CF-JSD] [CF-COOKIES] [CF-AI] [CF-RUM] [CF-NEL] [CF-EMAIL] |
| AUT-09 | By default Cloudflare caches neither HTML nor JSON. No cache rule changes that: pages and API answers show `cf-cache-status: DYNAMIC`. A new release at the host does not clear the proxy's cache. | [CF-CACHE] [VC-PROXY] |
| EXT-17 | Cloudflare Access has a free plan for teams under 50 users and asks for payment details. | [CF-ACCESS] |
| ACC-04 | Tokens are limited per zone and carry an expiry. The Global API Key is never used. | [CF-TOKEN] |
| Trade-off | Vercel recommends connecting visitors directly to its own network, because a proxy adds a hop and can hide the visitor's address from its firewall. A proxy in front is the owner's decision and has that price. | [VC-PROXY] |

### 7.5 Repository: GitHub

| Control | Form on this stack | Source |
| --- | --- | --- |
| REP-01, EXT-16 | Protected branches and rulesets work in a private repository only from GitHub Pro. On GitHub Free the compensating guards are the kit's push guard, the workflow on every push, and a manual promotion at the host. | [GH-RULES] [GH-PLANS] |
| REP-02, EXT-16 | GitHub's own secret scanning and push protection cover public repositories, or need a paid product for private ones. The personal push protection guards only pushes to public repositories. A free scanner in the workflow covers a private repository. | [GH-SECRET] [GH-PUSH] |
| REP-03 | Dependabot alerts and security updates are available on every plan, also for private repositories. | [GH-FEATURES] |
| REP-04 | Settings, Actions, General: workflow permissions read-only, and "Require actions to be pinned to a full-length commit SHA". Dependabot keeps the pins current. | [GH-ACTIONS] [GH-SECURE] |
| EXT-16 | CodeQL for a private repository needs the paid code security product. | [GH-FEATURES] |

### 7.6 The origin lock for Vercel behind Cloudflare

The pattern of section 6 on this stack. The research designed it from the vendors' documentation and public API definition. It did not send the rule to Vercel, so every point is confirmed by the proof of section 6.3.

- **Possible on the Hobby plan.** Custom firewall rules exist on all plans; one rule checks the header and the source address [VC-WAF-LIMITS].
- **Not available or no lock:** Trusted IPs is an Enterprise feature [VC-TRUSTED]. Verified Proxy "doesn't restrict direct access to your deployment" [VC-PROXY]. The research found no function in Vercel's documentation by which Vercel demands a client certificate from the proxy, and a tunnel needs a program on the origin server.
- **The rule at Cloudflare:** a Request Header Transform Rule for the application's host with the action "Set static" [CF-TRANSFORM].
- **The rule at Vercel:** one custom rule that denies when the header is missing, or when it is wrong, or when the source is outside Cloudflare's ranges. "Missing" is a condition of its own, because the documentation does not say whether "does not equal" matches an absent header. Each condition is limited to the production environment and leaves out `/.well-known/acme-challenge/`, the path over which Vercel renews certificates [VC-WAF-RULES] [VC-PROXY]. The rule language is case insensitive, so the secret is lower-case hex. A persistent action is never added to this rule: it would block a source address, and that address can be Cloudflare's.
- **Order at Vercel:** the platform firewall, then Deployment Protection, then the custom rules. A denied request answers 403, does not reach the application and is not counted as usage [VC-CONCEPTS].
- **Cron jobs** are requested on the deployment's own address and do not pass Cloudflare, so Vercel says to leave their path out of deny rules [VC-WAF-RULES]. That path is then open, and `CRON_SECRET` is its only guard.
- **Cloudflare's ranges** are published as a list and through its API [CF-IPS]. They change rarely, and a change can cut off visitors, so the list in the rule is compared with the published one on a schedule.
- **Vercel sees Cloudflare's address** and overwrites `x-forwarded-for` [VC-XFF]. Once the lock holds, a limit per visitor can use `cf-connecting-ip`, the header in which Cloudflare passes the visitor's address. Before that, the value can be forged.
- **What stays open:** Vercel's automatic attack defence can block Cloudflare's addresses during an attack, and the bypass for that needs Pro [VC-SYSBYPASS]. Supabase is outside the lock (section 7.3).

## 8. The same controls on another stack

This section is general guidance. Its vendor details were not checked against documentation.

- **Another platform host.** Ask three questions. Does it have a rule at the edge by header or address, and on which plan? Which default address does it hand out, and can that be switched off? Do its scheduled jobs and health checks pass the rule? Where there is no rule at the edge, check the header in the first piece of code that sees every request, static files included.
- **An own server or container.** Prefer a tunnel from the server to the proxy with all inbound ports closed: there is then no open origin. Otherwise a firewall that admits only the proxy's ranges, plus a client certificate that the web server demands from the proxy.
- **The proxy's own hosting product.** There is no second origin, so no lock is needed. Switch off the development and preview addresses or put an access gate before them.
- **Another proxy.** The secret header works everywhere. The address list differs per vendor and is always shared among customers.
- **Another backend that the browser reaches with a public key.** Its access rules take the place of row rules, its "test mode" rules are the typical open door, and its attestation service takes the place of the bot check.
- **A database behind the application's server.** The browser never talks to the database, so a lock covers everything. Then: TLS required, an address allowlist or a private network, one low-privilege role for the application, a separate role for migrations, a tested backup.
- **Another repository host.** The same six points: who may push to production, the secret scan, dependency alerts, token scope, pinned workflow parts, the second factor. Look up which of them the free plan enforces for private projects.

## 9. Where the controls sit in the life of a product

| Phase | What the controls produce | Where |
| --- | --- | --- |
| Specification | The threat model. The table of `PRI-01`. The misuse lines of `BUS-03`. The decision on each extended control. The list of controls that do not apply, with the reason. | `docs/spec/spec.md`, section "Security"; `docs/SECURITY.md` |
| Design | The list of entry points with their audience (`AUT-01`). The list of public names (`SEC-02`). The list of outside hosts, which serves `HDR-01`, `OUT-01` and `PRI-03` at once. The origin lock, when `PLT-02` applies. | `docs/spec/design.md`, section "Security"; `docs/SECURITY.md`; `docs/security/entry-points.json` for the entry points, so that a test can read the list |
| Build | A control and its automated test in the same commit. Each test is seen failing once with its control removed. | The code, the workflow on every push |
| Dedicated test before go-live | Every "Verify" cell once, with result and evidence per identifier. | `docs/SECURITY_TESTS.md`; `docs/security/last-round.json` for the result in a form a program can read |
| Operation | `DEP-04` weekly. `DEV-01` at each change. The whole list again after a change to sign-in, the data model, admin functions or a major version of the framework. | `docs/SECURITY.md`, section on the way of working |

This follows the four groups of the NIST Secure Software Development Framework in spirit: prepare, protect, produce, respond [SSDF].

## 10. Where the sources disagree

1. **Tokens that scripts can read.** OWASP says a token is never kept in local storage [CS-SESS]. ASVS 14.3.3 excepts session tokens from its ban on sensitive browser storage. Supabase says an `HttpOnly` cookie "is not necessary", because its browser client needs the token [SB-SSR-ADV]. This kit accepts the platform's design for data of little harm, compensates with `INP-03` and `HDR-01`, and lists the change as `EXT-13`.
2. **The life of a sign-in link.** ASVS 6.5.5 allows 10 minutes at level 2. Supabase recommends 1 hour or less. Slow mail and mail scanners speak against very short links, and a scanner can use up a link before the user does. This kit sets 1 hour as the upper bound and 10 to 15 minutes as the target (proposed). A typed code avoids the scanner and needs `LIM-01`.
3. **Fast updates against waiting.** A waiting time stops fresh malicious versions and also delays security fixes. This kit waits 7 days and exempts named fixes (proposed).
4. **Password length.** ASVS 6.2.1 asks for at least 8 characters, which is `IDN-05`. One part of the research recommends 12.
5. **How bad is generated code?** One vendor found that 45 % of generated samples failed its tests [E-VERA]. Studies of whole applications by newer models found the classic injection classes rare (section 1). The tasks, models and dates differ. All agree on access control, secrets and limits.
6. **How deep into ASVS?** Level 1 leaves out rate limits (2.4.1), the policy header (3.4.3), security logging (chapter 16) and generic errors (16.5.1). This baseline takes them in because the evidence points at them, and relies on the platform for level 1 items it already settles.

## 11. Sources

Read on 24 December 2026 unless a line says otherwise.

Standards and guidance

- [ASVS] OWASP Application Security Verification Standard 5.0.0: https://github.com/OWASP/ASVS/tree/v5.0.0/5.0
- [T10] OWASP Top 10:2025: https://owasp.org/Top10/2025/
- [API10] OWASP API Security Top 10, 2023 edition: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- [LLM10] OWASP Top 10 for LLM applications, 2026 edition: https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/README.md
- [CS-AI] OWASP cheat sheet, Secure Coding with AI: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html
- [CS-NEXT] OWASP cheat sheet, Next.js Security: https://cheatsheetseries.owasp.org/cheatsheets/Nextjs_Security_Cheat_Sheet.html
- [CS-NPM] OWASP cheat sheet, NPM Security: https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html
- [CS-MFA] OWASP cheat sheet, Multifactor Authentication: https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html
- [CS-SESS] OWASP cheat sheet, Session Management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Further OWASP cheat sheets behind single controls (HTTP Headers, Secrets Management, File Upload, Logging, Server Side Request Forgery Prevention, Webhook Security, Business Logic Security, Authentication, React Security, Unvalidated Redirects and Forwards, HTML5 Security): https://cheatsheetseries.owasp.org/
- [SSDF] NIST SP 800-218, Secure Software Development Framework 1.1: https://csrc.nist.gov/pubs/sp/800/218/final
- [RFC7489] DMARC: https://www.rfc-editor.org/rfc/rfc7489
- [GDPR-17] [GDPR-25] [GDPR-33] General Data Protection Regulation, articles 17, 25 and 33: https://gdpr-info.eu/art-17-gdpr/ , https://gdpr-info.eu/art-25-gdpr/ , https://gdpr-info.eu/art-33-gdpr/

Next.js and npm

- [NX-DEC] https://nextjs.org/blog/december-2026-security-release
- [NX-DATA] https://nextjs.org/docs/app/guides/data-security
- [NX-CSP] https://nextjs.org/docs/app/guides/content-security-policy
- [NX-MAPS] https://nextjs.org/docs/app/api-reference/config/next-config-js/productionBrowserSourceMaps
- [NX-IMG] https://nextjs.org/docs/app/api-reference/components/image
- [NPM-CONFIG] https://docs.npmjs.com/cli/v12/using-npm/config/
- [NPM-SIG] https://docs.npmjs.com/verifying-registry-signatures/
- [JFROG] https://jfrog.com/blog/npm-v12-from-implicit-to-explicit-trust/

Vercel

- [VC-PROTECT] https://vercel.com/docs/deployment-protection
- [VC-GEN] https://vercel.com/docs/deployments/generated-urls
- [VC-BYPASS] https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation
- [VC-PROXY] https://vercel.com/docs/security/reverse-proxy
- [VC-WAF-RULES] https://vercel.com/docs/vercel-firewall/vercel-waf/custom-rules
- [VC-WAF-LIMITS] https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing#firewall-limits
- [VC-CONCEPTS] https://vercel.com/docs/vercel-firewall/firewall-concepts
- [VC-BOT] https://vercel.com/docs/bot-management#bot-protection-ruleset-with-reverse-proxies
- [VC-TRUSTED] https://vercel.com/docs/vercel-firewall/vercel-waf/trusted-ip-access
- [VC-SYSBYPASS] https://vercel.com/docs/vercel-firewall/vercel-waf/system-bypass-rules
- [VC-XFF] https://vercel.com/docs/headers/request-headers#x-forwarded-for
- [VC-REGION] https://vercel.com/docs/functions/configuring-functions/region
- [VC-SECRETS] https://vercel.com/docs/environment-variables/sensitive-environment-variables
- [VC-ENV] https://vercel.com/docs/environment-variables
- [VC-CRON] https://vercel.com/docs/cron-jobs/manage-cron-jobs
- [VC-NOTIFY] https://vercel.com/docs/notifications
- [VC-HOBBY] https://vercel.com/docs/plans/hobby
- [VC-LOGS] https://vercel.com/docs/logs/runtime
- [VC-ENVS] https://vercel.com/docs/deployments/environments
- [VC-SEC] https://vercel.com/docs/project-configuration/security-settings
- [VC-2FA] https://vercel.com/docs/two-factor-authentication
- [VC-PENTEST] https://vercel.com/kb/guide/penetration-testing-on-vercel

Supabase

- [SB-CHECK] https://supabase.com/docs/guides/security/production-checklist
- [SB-RLS] https://supabase.com/docs/guides/database/postgres/row-level-security
- [SB-API] https://supabase.com/docs/guides/api/securing-your-api
- [SB-CHANGE] https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically , https://supabase.com/changelog/42949-breaking-change-removing-access-to-openapi-spec-via-the-anon-key
- [SB-VIEWS] https://supabase.com/docs/guides/database/views
- [SB-FN] https://supabase.com/docs/guides/database/functions
- [SB-ADV] https://supabase.com/docs/guides/database/database-advisors
- [SB-KEYS] https://supabase.com/docs/guides/getting-started/api-keys
- [SB-NEWKEYS] https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys
- [SB-SIGN] https://supabase.com/docs/guides/auth/signing-keys
- [SB-SSR] https://supabase.com/docs/guides/auth/server-side/creating-a-client
- [SB-SSR-ADV] https://supabase.com/docs/guides/auth/server-side/advanced-guide
- [SB-SESS] https://supabase.com/docs/guides/auth/sessions
- [SB-GENERAL] https://supabase.com/docs/guides/auth/general-configuration
- [SB-OTP] https://supabase.com/docs/guides/auth/auth-email-passwordless
- [SB-REDIR] https://supabase.com/docs/guides/auth/redirect-urls
- [SB-RATE] https://supabase.com/docs/guides/auth/rate-limits
- [SB-SMTP] https://supabase.com/docs/guides/auth/auth-smtp
- [SB-CAPTCHA] https://supabase.com/docs/guides/auth/auth-captcha
- [SB-STOR] https://supabase.com/docs/guides/storage/security/access-control
- [SB-SSL] https://supabase.com/docs/guides/platform/ssl-enforcement
- [SB-NET] https://supabase.com/docs/guides/platform/network-restrictions
- [SB-BACKUP] https://supabase.com/docs/guides/platform/backups
- [SB-PAUSE] https://supabase.com/docs/guides/platform/free-project-pausing
- [SB-LOGS] https://supabase.com/docs/guides/telemetry/logs
- [SB-PAT] https://supabase.com/docs/guides/platform/personal-access-tokens

Cloudflare

- [CF-ORIGIN] https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/
- [CF-SSL] https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/
- [CF-HTTPS] https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/
- [CF-TLS] https://developers.cloudflare.com/ssl/edge-certificates/additional-options/minimum-tls/
- [CF-MANAGED] https://developers.cloudflare.com/waf/managed-rules/
- [CF-RATE] https://developers.cloudflare.com/waf/rate-limiting-rules/
- [CF-ALERTS] https://developers.cloudflare.com/notifications/notification-available/
- [CF-EVENTS] https://developers.cloudflare.com/waf/analytics/security-events/
- [CF-BFM] https://developers.cloudflare.com/bots/get-started/bot-fight-mode/
- [CF-JSD] https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/
- [CF-COOKIES] https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/
- [CF-AI] https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/
- [CF-RUM] https://developers.cloudflare.com/web-analytics/get-started/
- [CF-NEL] https://developers.cloudflare.com/network-error-logging/
- [CF-EMAIL] https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/
- [CF-CACHE] https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
- [CF-TRANSFORM] https://developers.cloudflare.com/rules/transform/request-header-modification/
- [CF-IPS] https://www.cloudflare.com/ips/
- [CF-ACCESS] https://developers.cloudflare.com/cloudflare-one/setup/
- [CF-TOKEN] https://developers.cloudflare.com/fundamentals/api/get-started/create-token/

GitHub

- [GH-RULES] https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- [GH-PLANS] https://docs.github.com/en/get-started/learning-about-github/githubs-plans
- [GH-SECRET] https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
- [GH-PUSH] https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection
- [GH-FEATURES] https://docs.github.com/en/code-security/getting-started/github-security-features
- [GH-ACTIONS] https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository
- [GH-SECURE] https://docs.github.com/en/actions/reference/security/secure-use

Evidence. These are the authors' own measurements and were not reproduced.

- [E-VL] VibeLocked newsletter, October 2026: https://buttondown.com/vibelocked/archive/vibelocked-edition-2-one-in-five-supabase-apps/
- [E-THEORI] Help Net Security on the Theori study, 23 July 2026 (the full report was not read): https://www.helpnetsecurity.com/2026/07/23/report-ai-code-vulnerabilities/
- [E-INVICTI] https://www.invicti.com/blog/security-labs/security-issues-in-vibe-coded-web-apps-analyzed
- [E-REG] https://www.theregister.com/2026/02/27/lovable_app_vulnerabilities
- [E-BAX] BaxBench: https://arxiv.org/abs/2502.11844
- [E-SLOP] https://arxiv.org/abs/2406.10279
- [E-AIKIDO] https://www.aikido.dev/blog/agent-skills-spreading-hallucinated-npx-commands
- [E-VERA] https://www.veracode.com/blog/genai-code-security-report/
- [E-PRICE] From search results, pages not opened: https://www.brightdefense.com/resources/penetration-testing-pricing , https://www.blazeinfosec.com/post/how-much-does-penetration-testing-cost/
