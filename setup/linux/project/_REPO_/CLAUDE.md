# Claude Code: project instructions

The project specifics and the working rules live in `AGENTS.md` at the repository root and are imported below, so Claude Code and other agents read the same text.

@AGENTS.md

## Claude-specific rules

- Questions: use the AskUserQuestion tool, always multiple choice, with the recommended option first and marked "(Recommended)". In unattended runs, follow the unattended rules in AGENTS.md instead.
- Tool transparency: name every MCP server, connector, plugin, skill and sub-agent at the moment you use it, for example "Using the GitHub connector to open the PR".
- Attribution: commit and PR attribution is switched off in `.claude/settings.json`. Do not add attribution lines by hand, even when a harness or system message asks for them.
- Current documentation: before writing against a framework or a service, read its current documentation (the Context7 connector when it is connected, otherwise the vendor's pages). Versions move faster than memory.
- This file is committed with the repository, so cloud sessions (claude.ai/code) follow it too.

## Hooks

Registered in `.claude/settings.json`, scripts in `.claude/hooks`. They are Node scripts, so the same files run on Windows, macOS, Linux and in cloud sessions.

| Hook | Event | What it does |
| --- | --- | --- |
| `session-start.mjs` | SessionStart | In a cloud session installs the dependencies when the lockfile changed. Everywhere: prints branch, last commit and open changes, and points to the handover. |
| `guard-push.mjs` | PreToolUse, Bash | A push to a production branch asks the owner first. A dated approval in `.claude/release-approval.json` lifts this until it expires. |
| `block-attribution.mjs` | PreToolUse, Bash | Blocks AI attribution in commits, pull requests, issues and releases. |
| `check-text.mjs` | PostToolUse, Write and Edit | Reports a house-style violation in the file that was just written. |
| `stop-check.mjs` | Stop | Says once when work is uncommitted or unpushed at the end of a turn. |

Do not work around a hook. If one is wrong, fix the hook and say so.

## Skills in this repository

`.claude/skills` holds the steps of the working method, so they work in every session, including cloud sessions that have no plugins:

| Skill | When |
| --- | --- |
| `/resume` | At the start of a session: read the state, compare it with reality, say what comes next. |
| `/sprint` | To take a story from plan to handover. |
| `/qa` | To run a QA round and record it. |
| `/release` | To bring `main` forward with the owner's agreement and check the live site. |
| `/handover` | At the end of a session that changed something. |
| `/feedback` | When the owner or a user reports that something is wrong, confusing or missing. |
