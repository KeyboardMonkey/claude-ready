# <Project>: design

How the product is built and why this way. Written before building, and kept true afterwards.

## 1. Experience

- Apps that feel the way this one should, and what is taken from each: <list>.
- The journey through every major function: `diagrams/journey` (a flowchart).
- The main screens: `wireframe/index.html` (low fidelity, clickable). After the first release and before advanced features: a high-fidelity prototype.

### Interface rules

These hold for every screen. A rule that this product changes is listed in section 4 with the reason.

- **A block that is a link reacts as a whole.** When a whole card or row is a link or a button, pointing at it and reaching it with the keyboard change the background of the entire block. An underline alone is not enough.
  - Pressing it shows a pressed state.
  - No hover effect stays stuck after a tap on a touch screen: the hover style applies only where the device can hover.
  - The text keeps its contrast in every state: at least 4.5:1, or 3:1 for large text.
  - Keyboard focus is visible on the block itself.
  - With reduced motion switched on, the change happens without a transition.
- **Sizes.** Tap targets are at least 24 by 24 CSS pixels (WCAG 2.2, criterion 2.5.8).
- **Day and night.** Every screen works in both, and is looked at in both, in a phone width and a computer width.
- <Rules of this product: spacing, type, colour, motion.>

### Speed rules

Rules for new code that keep the budgets of `docs/PERFORMANCE.md`, section 3. A rule joins this list when a measurement showed its cause.

- **What every page loads is counted, not assumed.** The shared layout and the header import nothing that a page of plain text does not need. One import there reaches every page.
- **What only some visitors need is loaded when it is needed:** <for example the library of the account service, a heavy view, an editor>.
- **Nothing is computed per visit that could be a finished file.** What depends on the visit is decided in the browser: <which pages are static, and what the exceptions are>.
- **A page at rest is at rest.** Nothing is drawn again and again while it is off the screen.
- <Rules of this product: how long files are kept, the size of pictures, fonts.>

## 2. Architecture

- The central decision, in one or two sentences: <what the whole design follows from, and what it buys>.
- Dataflow and architecture, covering app, infrastructure and networking: `diagrams/architecture`.

| Part | Choice | Why |
| --- | --- | --- |
| App | <Framework and version> | <Reason> |
| Hosting | <Provider> | <Reason> |
| Data and sign-in | <Provider, region> | <Reason> |
| Domain | <DNS provider> | <Reason> |

## 3. Structure of the code

| Path | Responsibility | Depends on |
| --- | --- | --- |
| <`src/...`> | <What it does> | <What it uses> |

## 4. Design decisions

| Decision | Alternatives considered | Why this one |
| --- | --- | --- |
| <What> | <What else> | <Reason> |

## 5. Guardrails

Hooks and rules chosen for this project, and what each enforces: see `docs/PROCESS.md`, section 5. Skills and plugins used in this project's sessions: <list>.

## 6. Security

Filled by the security architect (`/security-architect`, section "Design") before code is written, and kept true afterwards. The lists of entry points, public names and outside hosts, what stands in front of the application, and the status of every control are in `docs/SECURITY.md`.

### Trust boundaries

Drawn into `diagrams/architecture`: <browser, hosting, database, each third party>. What crosses a boundary is checked on the receiving side: <where>.

### Where secrets live

| Secret | Lives in | Used by |
| --- | --- | --- |
| <Name only, never the value> | <Hosting environment variables: production, preview> | <Server code, never the browser> |

`.env.example` holds the names only. Nothing secret is in the repository.

### Row level security

| Table | Role | May read | May change | Test |
| --- | --- | --- | --- | --- |
| <table> | <anonymous, signed-in, admin> | <which rows> | <which rows> | <path of the test> |

### Least privilege

| Token or connector | Scope | Ends | Owner |
| --- | --- | --- | --- |
| <What> | <The smallest scope that does the work> | <date, or "does not end"> | <Who> |

### Third parties

| Service | Gets which data | Why |
| --- | --- | --- |
| <Service> | <What> | <Reason> |

`docs/PRIVACY_AUDIT.md` has each of them with what it receives, when and for how long, and the sentence of the privacy notice it has to match.

### Security headers and content security policy

<Which headers are sent and where they are set: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`.>

### Rate limits

| Action that costs money or sends a message | Limit | Enforced in |
| --- | --- | --- |
| <Sign-in mail, paid API call, upload> | <number per time> | <application, database, DNS provider> |

## 7. Testing

One row per suite or script, so that a reader knows what a red test stands for.

| What | How it is tested | Where | What it guards |
| --- | --- | --- | --- |
| <Part> | <Kind of test> | <Path> | <The rule that stays true while this passes> |

## 8. Known simplifications

- <Where the product is simpler than reality, on purpose, and what that means for a user.>
