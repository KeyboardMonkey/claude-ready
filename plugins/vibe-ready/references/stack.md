# The stack: setting it up and checking it

One section per service. Each says what it is for, how a session reaches it, how to check that it works, and what only the owner can do. Commands and addresses were read from the vendors' documentation on 22 December 2026 and are cited; vendors change them, so check the cited page when a command fails.

What each service needs for security (settings, plans, limits and their sources, read on 24 December 2026) is in `security-baseline.md`, section 7. Each section below ends with a pointer to it.

How a session reaches a service depends on where it runs:

| Where | How services are reached |
| --- | --- |
| Terminal, desktop app, IDE (local) | MCP servers added with `claude mcp add`, connectors of the signed-in Claude account, or a signed-in CLI (`gh`, `vercel`, `supabase`) |
| Cloud session (claude.ai/code) | Connectors of the Claude account, and servers in the repository's `.mcp.json`. User-level servers of a computer do not exist there |
| Chat (claude.ai and other assistants) | Connectors of the account only |

Connectors are added at `https://claude.ai/customize/connectors` (Customize, Connectors). Source: https://support.claude.com/en/articles/11176164

The command form for a local MCP server: `claude mcp add --transport http <name> <url>`, with `--scope local|project|user` (default `local`; `project` writes `.mcp.json`). Sign in with `/mcp` inside a session. For a project that is also worked on in cloud sessions use `--scope project` for every server, so the entry lands in `.mcp.json` and is committed. Source: https://code.claude.com/docs/en/mcp

## GitHub

- **For**: the repository, pull requests, the checks on every push.
- **Reach it**: in a cloud session, the session's own GitHub access (the Claude GitHub App on the repository). Locally: `gh auth login`, or the remote server `https://api.githubcopilot.com/mcp/` with a token (https://github.com/github/github-mcp-server).
- **Check**: read one repository of the user.
- **Set up a new repository**: create it empty, make the first commit on `main`, push `main` first. Locally start with `git init -b main`.
- **Commit identity**: the GitHub user name and the noreply address `ID+USERNAME@users.noreply.github.com` (GitHub, Settings, Emails, "Keep my email addresses private").
- **Only the owner**: repository settings, the default branch (Settings, Default branch), branch protection, deleting branches and pushing tags where the session's access forbids it.
- **Security**: `security-baseline.md`, section 7.5: what a free plan enforces for a private repository, dependency alerts, pinned actions, a secret scan in the workflow.

## Vercel

- **For**: hosting. Every push to a branch other than the production branch gets a preview deployment; a push to the production branch releases.
- **Reach it**: connector, or `claude mcp add --scope project --transport http vercel https://mcp.vercel.com` (https://vercel.com/docs/agent-resources/vercel-mcp), or the CLI (`vercel login`, `vercel link`; https://vercel.com/docs/cli).
- **Check**: list the teams or the projects.
- **Set up**: create the project and connect it to the repository after `main` exists. Confirm the production branch: Project Settings, Environments, Production, Branch Tracking (https://vercel.com/docs/git). Put the settings into Environment Variables.
- **Domain**: Project Settings, Domains, Add Existing. Vercel shows the record to create; the CNAME target is specific to the project (https://vercel.com/docs/domains/working-with-domains/add-a-domain).
- **Only the owner**: the production branch setting, where the session's access cannot change it; plan and billing.
- **Security**: `security-baseline.md`, section 7.2: previews behind a sign-in, secrets as write-only variables, firewall rules, the region, logs and usage alerts. The plan decides whether tests against the live site are allowed (`security-testing.md`, section 2).

## Cloudflare

- **For**: the domain and its DNS records.
- **Reach it**: connector, or the API server `https://mcp.cloudflare.com/mcp` (https://developers.cloudflare.com/agents/model-context-protocol/mcp-servers-for-cloudflare/). Older Cloudflare connectors cover Workers and storage only and cannot change DNS; say so when that is what is connected.
- **Check**: list the zones. If the connected server has no DNS tools, DNS is the owner's step in the dashboard.
- **Set up**: add the record Vercel shows for the domain. Set it to "DNS only"; if it is proxied, SSL/TLS must be "Full (strict)" (https://vercel.com/kb/guide/cloudflare-with-vercel).
- **Only the owner**: usually the DNS record itself. Write the exact record (type, name, target, proxy off) into the handover.
- **Security**: "DNS only" leaves Cloudflare out of the traffic. When the owner wants its firewall and bot defence in front of the product, the record is proxied and the origin is locked: a visitor who asks the hosting's own address would otherwise get the product without the proxy. `security-baseline.md`, sections 6, 7.4 and 7.6.

## Supabase

- **For**: the database and sign-in.
- **Reach it**: connector, or `claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp"` (https://supabase.com/docs/guides/getting-started/mcp), or the CLI (`supabase login`, `supabase link --project-ref <id>`).
- **Check**: list the projects.
- **Set up**: create the project in the region the data must stay in. The region cannot be changed afterwards; for residency in the EU pick an exact EU region (https://supabase.com/docs/guides/platform/regions). Enable row-level security on every table in an exposed schema before it holds data (https://supabase.com/docs/guides/database/postgres/row-level-security). Keep schema changes as migration files in the repository. Run the security advisor after each schema change; the security architect's pass (QA area H) needs it to report no error.
- **Keys**: the publishable key (`sb_publishable_...`) may be in the browser; the secret key (`sb_secret_...`) stays on the server. The older `anon` and `service_role` keys are being retired (https://supabase.com/docs/guides/api/api-keys). Both live in environment variables, never in git.
- **Only the owner**: plan and billing, the mail provider for sign-in mails.
- **Security**: `security-baseline.md`, section 7.3. The browser talks to Supabase directly, so row level security, grants, the sign-in settings and the limits are the whole protection there.

## Atlassian (Jira and Confluence)

- **For**: the stories (Jira) and the overview page with its decision log (Confluence).
- **Reach it**: connector, or `claude mcp add --scope project --transport http atlassian https://mcp.atlassian.com/v2/mcp` (https://support.atlassian.com/atlassian-rovo-mcp-server/docs/getting-started-with-the-atlassian-remote-mcp-server/).
- **Check**: list the accessible sites, then one search.
- **Set up**: one Jira project for all apps, one epic per app, stories under it. One Confluence page per app. The conventions are in `playbook.md`, section 12.
- **Without it**: `docs/BACKLOG.md` holds the stories, and the overview lives in the README. The method works; the owner loses the view outside the repository.

## Documentation server (Context7)

- **For**: the current documentation of frameworks and services, so that code is written against the installed version and not against memory.
- **Reach it**: connector, or the server `https://mcp.context7.com/mcp` with an API key (https://context7.com/docs/resources/all-clients).
- **Without it**: read the vendor's pages, and the guides a framework ships with its package.

## A browser for the checks

- **For**: QA areas C to F: flows, screenshots, page sweeps.
- **Reach it**: Playwright with Chromium. Cloud sessions have both preinstalled. Locally, install them in the project as a development dependency.
- **Limit**: a headless browser with software rendering says nothing about speed on a real device. That check is the owner's.

## Skills and plugins worth having

| What | Used for |
| --- | --- |
| This plugin (`vibe-ready@claude-ready`) | Starting, aligning and running projects, with the roles of a software shop as skills |
| A design skill (for example `frontend-design` or `artifact-design`) | Wireframes and prototypes |
| A code review skill | A read of the change before a release |
| A session-start skill, where offered | Writing the SessionStart hook of an unusual project |
| A settings skill (for example `update-config`) | Changing hooks and permissions safely |

List what is available in the session before proposing any; names differ between surfaces.
