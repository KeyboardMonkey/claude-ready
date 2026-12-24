# Environments: where Claude runs, and what differs

The method is the same everywhere. What differs is what reads which file, and what a session can reach. Install commands were read from the documentation on 22 December 2026 (https://code.claude.com/docs/en/setup).

## The four places

| | Terminal (CLI) | Desktop app and IDE | Cloud session (claude.ai/code) | Chat (claude.ai, other assistants) |
| --- | --- | --- | --- | --- |
| Runs on | Your computer | Your computer | A temporary machine | No machine |
| Reads user-level rules (`~/.claude`) | Yes | Yes | No | No |
| Reads the repository's `AGENTS.md`, `CLAUDE.md`, `.claude/` | Yes | Yes | Yes | Only if you paste or attach them |
| Hooks | User and project | User and project | Project only | None |
| Plugins | Installed per user or project | Same settings as the terminal | From the Claude account (`claude.ai/customize`), not from the repository | Not relied on. The method is read as text (`BOOTSTRAP.md`); where the app offers it, single skills can be uploaded |
| Repository skills (`.claude/skills`) | Yes | Yes | Yes | No |
| Services | MCP servers, connectors, CLIs | Same | Connectors, and `.mcp.json` of the repository | Connectors |
| What survives | Your disk | Your disk | Only what is committed and pushed | The conversation |

Consequences:

1. **Everything a project needs is committed in the project.** Rules, hooks and skills in the repository work in all three places that have a machine. That is why `/vibe-ready:build` copies them in.
2. **User-level files are a convenience for local work.** They make every project on that computer follow the rules, including ones without the project files.
3. **A chat gets the rules as text.** Paste the text of https://github.com/KeyboardMonkey/claude-ready/blob/main/setup/web/instructions.md into the instructions field of the account, with your own identity in place of its placeholders. To start a project in a chat, tell the assistant to read `BOOTSTRAP.md` of that repository and follow it.
4. **A cloud session cannot do everything.** Typically not: push tags, delete branches, change repository or hosting settings. These go into the handover with the exact clicks for the owner.
5. **A cloud session sees the internet through a gateway.** A test of TLS, or of whether an origin answers past its proxy, can judge the gateway instead of the target. Such tests run from a runner of the repository host or from the owner's computer (`security-testing.md`, section 8, observed in one cloud session on 24 December 2026).

## Installing Claude Code

| System | Command |
| --- | --- |
| macOS, Linux, WSL | `curl -fsSL https://claude.ai/install.sh \| bash` |
| Windows, PowerShell | `irm https://claude.ai/install.ps1 \| iex` |
| Any, with Node.js 18 or later | `npm install -g @anthropic-ai/claude-code@latest` |

Check with `claude --version` and `claude doctor`. Sign in by running `claude` and following the browser prompt.

- **Windows**: install Git for Windows as well. Claude Code then runs commands and hooks in its Bash; without it, in PowerShell.
- **Desktop app**: macOS and Windows downloads are linked from https://code.claude.com/docs/en/desktop. It shares its settings with the terminal.
- **Cloud sessions**: https://claude.ai/code, on a paid plan. Authorise GitHub in the browser and install the Claude GitHub App on the repositories you want to use (https://code.claude.com/docs/en/web-quickstart).
- **IDE**: the "Claude Code" extension for VS Code; a plugin for JetBrains IDEs.

## Paths per system

| File | Linux | macOS | Windows |
| --- | --- | --- | --- |
| User-level rules | `/home/<you>/.claude/CLAUDE.md`, `AGENTS.md` | `/Users/<you>/.claude/CLAUDE.md`, `AGENTS.md` | `C:\Users\<you>\.claude\CLAUDE.md`, `AGENTS.md` |
| User-level settings | `/home/<you>/.claude/settings.json` | `/Users/<you>/.claude/settings.json` | `C:\Users\<you>\.claude\settings.json` |
| User-level hooks | `/home/<you>/.claude/hooks/` | `/Users/<you>/.claude/hooks/` | `C:\Users\<you>\.claude\hooks\` |
| Project rules | `<repo>/AGENTS.md`, `<repo>/CLAUDE.md` | same | same |
| Project settings, hooks, skills | `<repo>/.claude/settings.json`, `<repo>/.claude/hooks/`, `<repo>/.claude/skills/` | same | same |
| Project documents | `<repo>/docs/`, `<repo>/docs/spec/` | same | same |

The `setup/` folder of the claude-ready repository mirrors these paths, one folder per system.

## Hooks on every system

The project hooks are Node scripts registered in "exec form": the command is `node` and the script is an argument. No shell is involved, so the same `settings.json` works on Windows, macOS and Linux:

```json
{ "type": "command", "command": "node", "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/guard-push.mjs"] }
```

Node must be installed. It is on every machine that builds a JavaScript project, and in every cloud session.

The user-level hooks of the claude-ready repository are shell scripts (Bash for Linux and macOS, PowerShell for Windows), because a user's computer is not guaranteed to have Node on the path of every tool.

## Other coding agents

`AGENTS.md` at the root of the repository is read by Codex, Cursor, Copilot, Gemini CLI, Aider and others (https://agents.md). Claude Code reads `CLAUDE.md`, which imports `AGENTS.md` with the line `@AGENTS.md`, so all of them follow the same text. Hooks and skills are specific to Claude Code; another agent follows the rules as text and runs the same check commands.
