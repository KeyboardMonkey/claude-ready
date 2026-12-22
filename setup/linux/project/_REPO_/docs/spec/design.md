# <Project>: design

How the product is built and why this way. Written before building, and kept true afterwards.

## 1. Experience

- Apps that feel the way this one should, and what is taken from each: <list>.
- The journey through every major function: `diagrams/journey` (a flowchart).
- The main screens: `wireframe/index.html` (low fidelity, clickable). After the first release and before advanced features: a high-fidelity prototype.

## 2. Architecture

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

## 6. Testing

| What | How it is tested | Where |
| --- | --- | --- |
| <Part> | <Kind of test> | <Path> |

## 7. Known simplifications

- <Where the product is simpler than reality, on purpose, and what that means for a user.>
