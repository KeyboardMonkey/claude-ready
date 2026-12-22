# MCP servers

MCP server configs that were tried in real sessions, ready to add to a new setup. Secrets never go in these files: they reference environment variables with `${VAR}`.

## Layout

One file per server, in the `.mcp.json` format so it can be merged as is:

```
mcps/
  _template.mcp.json    one HTTP and one stdio example
  <server-name>.mcp.json
```

## Install

Option 1, with the CLI (writes to your user config, available in every project):

```bash
claude mcp add --scope user --transport http <name> <url>
```

```bash
claude mcp add --scope user <name> -- <command> [args...]
```

Option 2, for one repository: merge the server's entry into `<repo>/.mcp.json` under `mcpServers` and commit it, or let the CLI write it with `--scope project` in place of `--scope user`. Claude Code asks for approval before it uses project servers.

Which scope to use: `plugins/vibe-ready/references/stack.md` says it in its opening section. A project that is also worked on in cloud sessions uses `--scope project` for every server, because user-level servers of a computer do not exist in a cloud session.

`${VAR}` and `${VAR:-default}` expand in `command`, `args`, `env`, `url` and `headers`. Source: [Claude Code MCP docs](https://code.claude.com/docs/en/mcp).

Connectors of the Claude account are added at `https://claude.ai/customize/connectors` (Customize, Connectors). They are managed in the app and are separate from these files. List the ones you rely on in the catalog anyway, so a new setup can reconnect them.

## Catalog

| Server | Type | Config file or connector | Used for | Needs | Tested on |
| --- | --- | --- | --- | --- | --- |
| Vercel | HTTP, sign-in in the browser | `vercel.mcp.json`, or the Vercel connector | Hosting, previews, production | A Vercel account | Connector, in cloud sessions |
| Supabase | HTTP, sign-in in the browser | `supabase.mcp.json`, or the Supabase connector | Database, sign-in, security advisor | A Supabase account | Connector, in cloud sessions |
| Atlassian | HTTP, sign-in in the browser | `atlassian.mcp.json`, or the Atlassian connector | Jira stories, Confluence overview page | An Atlassian site | Connector, in cloud sessions |
| Cloudflare | HTTP, sign-in in the browser | `cloudflare.mcp.json`, or a Cloudflare connector | Domain and DNS | A Cloudflare account. Older connectors cover Workers and storage only | File not tested; an older connector was used |
| Context7 | HTTP, API key | `context7.mcp.json`, or the Context7 connector | Current documentation of frameworks and services | `CONTEXT7_API_KEY` for the file | Connector, in cloud sessions |

The addresses were read from each vendor's documentation on 22 December 2026; the sources are listed in `plugins/vibe-ready/references/stack.md`. Sign in to a server that uses the browser with `/mcp` inside a session.
