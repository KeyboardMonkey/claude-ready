# Plugins

This folder holds the plugins of this repository and a catalog of third-party plugins worth installing.

## Layout

```
plugins/
  .claude-plugin/
    marketplace.json    the same marketplace as at the repository root, for a local clone
  vibe-ready/           the claude-ready method as a plugin: ten skills named after the roles of a software shop, references, templates
  _template/            copy this to start a new plugin
    .claude-plugin/
      plugin.json       manifest; only "name" is required
```

Every folder of a plugin besides `.claude-plugin/` sits at the plugin root: `skills/<name>/SKILL.md`, `agents/`, `hooks/hooks.json`, `.mcp.json`. Sources: [plugin manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference), [plugin marketplaces](https://code.claude.com/docs/en/plugin-marketplaces).

The marketplace that GitHub users add is `.claude-plugin/marketplace.json` at the repository root. A plugin name must not begin with "claude-"; the validator refuses it. A plugin that was renamed gets an entry in `renames` of both marketplace files, from its former name to its current one, so that earlier installs are moved.

## Install

From GitHub:

```bash
claude plugin marketplace add KeyboardMonkey/claude-ready
```

```bash
claude plugin install vibe-ready@claude-ready
```

From a local clone, run from the repository root:

```bash
claude plugin marketplace add ./plugins
```

For one session without installing:

```bash
claude --plugin-dir ./plugins/vibe-ready
```

## Add a plugin

1. Copy `_template` to `plugins/<plugin-name>`, set `name` in its `plugin.json`, and add the parts it needs.
2. Add an entry to both marketplace files: `"source": "./plugins/<plugin-name>"` at the root, `"source": "./<plugin-name>"` in this folder.
3. Check it:

```bash
claude plugin validate ./plugins/<plugin-name>
```

```bash
claude plugin validate .
```

## Catalog

| Plugin | Marketplace | Install | Used for | Tested on |
| --- | --- | --- | --- | --- |
| `vibe-ready` | `claude-ready` (this repository) | `claude plugin install vibe-ready@claude-ready` | Starting, aligning and running projects | Validated with Claude Code 2.1.354 on Linux; the skills were written from a project run in cloud sessions |
