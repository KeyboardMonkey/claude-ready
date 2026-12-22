---
name: doctor
description: Check that this session has everything the claude-ready method needs (Git, Node, GitHub access, the Vercel, Supabase, Cloudflare and Atlassian connectors, the documentation connector, rules and hooks) and say exactly how to set up whatever is missing, for the terminal, the desktop app, cloud sessions and chat, on Windows, macOS and Linux. Use before starting a project, when a connector seems broken, or when the user asks whether their setup is complete.
---

# Doctor: is this session ready?

Check, do not assume. Run each check, record what you saw, and end with one table. Change nothing except where a step says "offer".

Details for every fix are in `references/stack.md` and `references/environments.md` of this plugin (two folders up from this file). Read the section you need when an item fails. If you cannot read them, use `https://github.com/KeyboardMonkey/claude-ready`, folder `plugins/ready/references`.

## 1. Where am I running?

Find out and say it in one line:

| Sign | Environment |
| --- | --- |
| `CLAUDE_CODE_REMOTE` is `true` | A cloud session (Claude Code on the web). The machine is temporary; only what is committed and pushed survives. |
| A shell and a file system, no such variable | A local session: terminal, desktop app or IDE extension. Note the operating system. |
| No shell | A chat (claude.ai, ChatGPT or similar). You can plan, write files for download and use connectors, but you cannot run commands. |

## 2. Tools (sessions with a shell)

Run each command and note the version or the error:

```bash
git --version
```

```bash
node --version
```

```bash
npm --version
```

```bash
gh --version
```

```bash
git config user.name; git config user.email
```

- Git and Node are required. Node also runs the project hooks.
- `gh` is optional where a GitHub connector or the session's own GitHub access exists.
- On Windows, check that Git for Windows is installed; Claude Code uses its Bash. The user-level hooks for Windows run in PowerShell 7: check `pwsh --version` before offering to install them.
- The commit address must be a GitHub noreply address. If it is a personal address, say so and give the fix.

## 3. Access to the stack

For each service, make one harmless read call through its connector or CLI. A connector that is listed but refuses the call counts as not working.

| Service | Needed for | Check |
| --- | --- | --- |
| GitHub | Repository, pull requests | List or read one repository of the user |
| Vercel | Hosting, previews, production | List projects or teams |
| Supabase | Database and sign-in | List projects |
| Cloudflare | Domain and DNS | List zones or read the account. Say plainly if the connected server cannot manage DNS; then DNS is done by the user in the dashboard |
| Atlassian | Jira stories, Confluence overview page | List accessible sites, then one search |
| Documentation (Context7) | Current docs of frameworks and services | Resolve one library name |

In a cloud session and in chat, services come as account connectors (settings of the Claude account). In a local session they are MCP servers (`claude mcp list`) or CLIs that are signed in.

## 4. Rules, hooks, skills, plugins

- User-level rules (local sessions only): do `~/.claude/CLAUDE.md` and `~/.claude/AGENTS.md` exist? On Windows the folder is `%USERPROFILE%\.claude`. If they are missing, offer to install them as step 2 of the `build` skill says.
- In a repository: are `AGENTS.md` and `CLAUDE.md` at the root, is `.claude/settings.json` valid JSON, are the five hooks present and registered? Pipe a sample event into `guard-push.mjs` to see that Node runs it.
- Is this plugin installed (`claude plugin list` in a shell shows `ready@claude-ready`; in a cloud session look for the `ready:` skills in the session's skill list)? In a cloud session plugins come from the user's Claude account, not from the repository; the repository's own `.claude/skills/` are what works there.
- Which design, review and document skills are listed in this session. Name the ones the method uses when present: a design skill for wireframes, a code review skill, a browser automation tool for the checks.

## 5. Report

One table, then the fixes in the order the user should do them.

| Item | State | What to do |
| --- | --- | --- |
| <tool, connector, rule> | ready, missing, not working, not needed here | <the exact step, or nothing> |

Then:

- **Blocking**: items without which a project cannot be started here.
- **Recommended**: items that have a fallback, and the fallback.
- **Only the owner can do**: account settings, sign-ins, plan limits. Give the clicks.

If the user wants to fix something now, walk them through it one item at a time and run that item's check again afterwards.
