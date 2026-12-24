# Cloud sessions (Claude Code on the web)

A cloud session runs on a temporary machine that starts from a fresh clone of the repository. It reads only what is committed there. Facts on this page were read from the documentation on 22 December 2026: https://code.claude.com/docs/en/web-quickstart and https://code.claude.com/docs/en/cloud-environments.

## What it needs

| Need | Where it is set up |
| --- | --- |
| A paid Claude plan with Claude Code | The Claude account |
| Access to the repository | Authorise GitHub at https://claude.ai/code and install the Claude GitHub App on the repositories you want to use |
| The services of the stack | Connectors of the Claude account: https://claude.ai/customize/connectors. Add Vercel, Supabase, Cloudflare and Atlassian there, and a documentation connector |
| The method's commands | The repository's own `.claude/skills` (seven role skills, copied in by `/vibe-ready:build`), or the plugin added to the account: claude.ai, Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready` |
| Dependencies | The repository's SessionStart hook installs them when the lockfile changed |
| Network access to other hosts | The environment's network setting. The default allows package registries; other hosts are added in the environment's settings |

## What it reads, and what it does not

| Reads | Does not read |
| --- | --- |
| `<repo>/AGENTS.md`, `<repo>/CLAUDE.md` | `~/.claude/CLAUDE.md` and other user-level files |
| `<repo>/.claude/settings.json` and its hooks | Plugins named in the repository's settings (`enabledPlugins`) |
| `<repo>/.claude/skills`, `agents`, `commands`, `rules` | MCP servers added at user level on a computer |
| `<repo>/.mcp.json` | Anything that was never committed |

## What it cannot do

Typically: push tags, delete branches, change repository settings, change the production branch on the hosting. Write the exact clicks for the owner into `docs/HANDOVER.md`. Do not look for a way around.

A cloud session reaches the internet through a gateway. A test of whether an origin answers past its proxy, and a scan of TLS, can therefore judge the gateway instead of the target (observed in one cloud session on 24 December 2026). The security test round runs such checks from a workflow on the repository host or from the owner's computer: `plugins/vibe-ready/references/security-testing.md`, section 8.

## What gets lost

Everything that is not committed and pushed when the session ends. The Stop hook of the project template says so once per turn; commit and push when a step is finished.

## Starting a project from a cloud session

The repository has to exist before the session: create an empty private repository, give the Claude GitHub App access to it and start the session on it. A session that runs on another repository, or on none, normally cannot create one or reach it.

A new, empty repository gives the session a working branch of its own. Push `main` first all the same, with the owner's agreement, so that `main` becomes the default branch on GitHub and the production branch on the hosting. A project that starts on the session branch needs both settings repaired by hand later.
