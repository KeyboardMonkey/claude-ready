# AGENTS.md

How to work on this repository. It is a public kit that other people point their assistant at, so every change is read by strangers and by their agents.

## Read first

1. `docs/HANDOVER.md`: where the repository stands, what is next, what waits for the owner.
2. `README.md`: what the kit is and how its parts fit together.
3. `BOOTSTRAP.md`: what an assistant does when it is pointed here. Keep it true whenever the layout or the plugin changes.

## Where things come from

One source, many copies. The sources are under `plugins/vibe-ready/`:

| Source | Written to |
| --- | --- |
| `templates/global/AGENTS.md` | the six user-level `AGENTS.md` files under `setup/<system>/global/` |
| `templates/parts/AGENTS.project-head.md` plus the rules above | `templates/project/AGENTS.md` |
| `skills/{engineering-manager,project-manager,product-manager,qa-analyst,release-manager,technical-writer,security-architect}/SKILL.md` | `templates/project/.claude/skills/` |
| `templates/project/` | `setup/<system>/project/_REPO_/` for linux, mac and windows |
| `references/playbook.md` | `docs/PLAYBOOK.md` |
| `templates/project/.claude/hooks/` | `.claude/hooks/` of this repository |

Never edit a copy. Change the source, then run `node scripts/sync.mjs`. The user-level `CLAUDE.md`, `settings.json` and hook scripts under `setup/<system>/global/` are not generated; a change to one is made in all three systems.

## Before calling something done

```bash
node scripts/sync.mjs --check
```

```bash
node --test setup/tests/project-hooks.test.mjs
```

```bash
setup/tests/hooks.test.sh setup/linux/global/home/_USER_/.claude/hooks
```

```bash
node --test setup/tests/installers.test.mjs
```

```bash
claude plugin validate ./plugins/vibe-ready && claude plugin validate .
```

A change to a hook comes with a test case. A change to a Bash installer comes with a case in `setup/tests/installers.test.mjs`, which runs the installers against temporary home folders and repositories. A change to one Bash installer is made in the Linux and the macOS file alike, and mirrored in the PowerShell installer. Say plainly what was not run: nothing here has been run on Windows or macOS itself, and the PowerShell installers have no test.

## The plugin and its skills

The plugin is `vibe-ready` in the marketplace `claude-ready`. Its ten skills are named after the roles of a software shop: `build` (the start command), `devops-engineer`, `cto`, `engineering-manager`, `project-manager`, `product-manager`, `security-architect`, `qa-analyst`, `release-manager`, `technical-writer`. The last seven are the project skills. A new skill is a role of the operating model or it is not added. Every `SKILL.md` uses only `name` and `description` in its frontmatter, opens by saying which role it acts as, and ends with the credit line. The counts "ten skills" and "seven project skills", the QA areas "A to H", the two checklists 15.1 and 15.2 and the eleven points of the launch checklist are repeated in the READMEs, the playbook, the guide and the skills; a change to one is made in all. The same holds for the nine steps of the sprint path, the four levels of severity, the sentence of the security gate, the list of a project's documents and the description of `guard-push.mjs` in the hooks tables.

The document templates are under `plugins/vibe-ready/templates/project/docs/`: twelve documents and two JSON records. The table that lists them, with what each is for and the step at which it is written, stands in `README.md`, in the plugin's `README.md`, in the playbook (section 4) and in `docs/PROCESS.md` of the template; the guide and the three `setup/<system>/project/README.md` files carry the tree. A template that is added, removed or renamed is changed in all of them and in the list `DOCUMENTS` of `setup/tests/installers.test.mjs`, which fails otherwise. `docs/SECURITY_TESTS.md` keeps one line that begins with `Commit:` per round, because `guard-push.mjs` reads it; a test holds that too. The test identifiers of its plan (`T-AUT-01`) name the baseline controls they prove, so a control that is renumbered is changed there as well.

The security controls have one source: `plugins/vibe-ready/references/security-baseline.md`. Its identifiers (`AUT-04`, `EXT-07`) are used by `references/security-testing.md`, by the controls table of `templates/project/docs/SECURITY.md`, which names every one of them, and by the test plan of `templates/project/docs/SECURITY_TESTS.md`. A control that is added, removed or renumbered is changed in all four, and the count in the baseline is corrected.

## Rules of this repository

- **No personal details.** No name, email address, domain, project name, account id or tracker key of any person or private project, in any file. Identity in the rules is a placeholder: `{{GIT_NAME}}`, `{{GIT_EMAIL}}`, `{{SIGNATURE}}`, `{{SIGNATURE_B64}}`. There are two exceptions. The owner's signature appears where the owner put it and nowhere else. The owner's credit line, `Syed Ishaq B. | ishaqzafar.com`, appears in the plugin manifest and both marketplace files, in a section "Credits" at the end of `README.md` and of the plugin's `README.md`, as the last line of every `SKILL.md` of the plugin, of `references/playbook.md` and of `BOOTSTRAP.md`, and in the footer of the guide. The owner's name also stands in the copyright line of `LICENSE`. Neither carries an email address. It never goes into a file that becomes the user's own rules (`templates/global/AGENTS.md`, `templates/parts/AGENTS.project-head.md`, the project `AGENTS.md` and `CLAUDE.md`, `setup/web/instructions.md`): there the placeholders stand for the user's identity.
- **Facts are verified and dated.** An install command, an address or a menu path is read from the vendor's current documentation before it is written here, with the page and the date. `plugins/vibe-ready/references/stack.md` is where they live; other files point to it. What a service needs for security lives in `references/security-baseline.md`, section 7, and what a provider allows a tester in `references/security-testing.md`, section 2, each statement with its source in the list at the end of the page.
- **The folder layout mirrors real paths.** `_USER_` stands for a user folder, `_REPO_` for a repository. A file sits in this repository where it sits on disk.
- **No em dashes**, anywhere. No reference to an AI tool as author or contributor in commits or files.
- **Plain language.** Full sentences, the thing named by its name. A beginner reads this.
- **Ask the owner before deleting anything**, and before a change to `main` that the owner has not asked for. `main` is what the public sees.
- Commit with a GitHub noreply address. Small commits, each passing the checks above.
