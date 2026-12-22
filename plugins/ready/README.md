# ready

A Claude Code plugin that starts, adopts and runs a software project so that any later session, on any computer, can continue it. It packages the working method of the claude-ready repository: a preflight for tools and connectors, a multiple-choice intake, a tracker with stories that say when they are done, a repository skeleton with rules, hooks and documents, spec-driven sprints, QA rounds with a written record, releases the owner agrees to, and a handover at the end of every session.

The stack it sets up and checks: GitHub, Vercel, Cloudflare, Supabase and Atlassian (Jira and Confluence), with a documentation server for current framework docs.

## Install

In Claude Code:

```
/plugin marketplace add KeyboardMonkey/claude-ready
```

```
/plugin install ready@claude-ready
```

From a shell:

```bash
claude plugin marketplace add KeyboardMonkey/claude-ready
```

```bash
claude plugin install ready@claude-ready
```

For cloud sessions (Claude Code on the web), add the marketplace to your Claude account: claude.ai, Customize, Plugins, Add, Add marketplace, `KeyboardMonkey/claude-ready`. Create an empty repository for the project first and start the session on it.

The kit does not rely on the plugin reaching a chat in the Claude apps. There, tell the assistant to read `BOOTSTRAP.md` of the claude-ready repository and follow it; where the app offers it, the skills can also be uploaded one by one.

## Commands

| Command | What it does |
| --- | --- |
| `/ready:build` | Starts a new project: preflight, intake, tracker, repository, wireframe, hosting and database, first sprint. |
| `/ready:doctor` | Checks tools, connectors, rules, hooks and plugins, and says how to set up what is missing. |
| `/ready:adopt` | Audits an existing repository against the method and brings it into line after your go-ahead. |
| `/ready:resume` | The handshake at the start of a session. |
| `/ready:sprint` | One piece of work from plan to handover. |
| `/ready:qa` | A QA round and its record. |
| `/ready:release` | A release with your agreement, verified on the live site. |
| `/ready:handover` | The handshake at the end of a session. |
| `/ready:feedback` | Turns a report or a screenshot into checked work. |

`/ready:build` copies the last six into the new repository as `.claude/skills`, where they are typed without the prefix (`/sprint`). Cloud sessions load a repository's own skills and hooks but not the plugins named in its settings, so the project keeps working there.

## What is inside

```
ready/
  .claude-plugin/plugin.json
  skills/<name>/SKILL.md        the nine commands
  references/
    playbook.md                 the method in full, with the reasons
    stack.md                    setting up and checking each service
    environments.md             terminal, desktop, cloud and chat; Windows, macOS, Linux
  templates/
    global/AGENTS.md            the user-level rules
    project/                    what a new repository gets: AGENTS.md, CLAUDE.md, .claude/, docs/
```

The project hooks are Node scripts registered in exec form, so the same files run on Windows, macOS, Linux and in cloud sessions.

## Name

The repository and the marketplace are called claude-ready. The plugin is called `ready` because plugin names that begin with "claude-" are reserved.
