# Global files

These files go in your home directory. Claude Code reads them in every local session (terminal, desktop app, IDE). Codex CLI reads `~/.codex/AGENTS.md`.

## Layout

`_USER_` stands for your user folder. Everything under it mirrors where the file belongs on disk.

```
global/
  install.sh
  Users/_USER_/                 = ~  (/Users/<you>)
    .claude/
      CLAUDE.md                 Claude Code global memory, imports AGENTS.md
      AGENTS.md                 the shared rules
      settings.json             attribution off, permissions, hooks
      hooks/
        block-em-dash.sh
        block-attribution.sh
        build-workflow-reminder.sh
    .codex/
      AGENTS.md                 Codex CLI global rules (same text)
```

## Install

```bash
git clone https://github.com/KeyboardMonkey/claude-ready.git
```

```bash
cd claude-ready/setup/mac/global
```

```bash
./install.sh --dry-run
```

```bash
./install.sh --name "<github user>" --email "<ID+user@users.noreply.github.com>" --signature "<optional>"
```

The installer writes your own commit identity and signature into the rules. Without the options it asks for them when it runs in a terminal; a value you leave out stays a `{{placeholder}}` and the agent will ask you for it. A signature given as an empty text (`--signature ""`) records that you want none, and no session asks again. The commit address should be your GitHub noreply address (GitHub, Settings, Emails).

### Files you already have

The installer does not replace your own settings without saying so. The dry run names for each file what would happen, and changes nothing.

| The dry run says | What the installer then does |
| --- | --- |
| `would install` | The file does not exist yet. It is written. |
| `would replace (backup kept)` | `AGENTS.md` or a hook exists and differs. The previous file stays beside it as `<file>.bak.<timestamp>`, and the kit's file takes its place. |
| `would keep yours and write settings.claude-ready.json` | You have a `settings.json` of your own. It stays untouched. The kit's settings are written beside it as `~/.claude/settings.claude-ready.json`. |
| `would append to yours (backup kept)` | You have a `CLAUDE.md` of your own. Your text stays, and the kit's text is added below it under one marker line. A second run does not add it again. The previous file is kept as a backup. |
| `unchanged` | The file already holds the kit's content. |

When the installer kept your `settings.json`, merge the side file into it: add the keys it lacks (`attribution`, the entries of `permissions.deny` and `permissions.ask`, the three hooks) and remove none of your own, for example `enabledPlugins`. The hooks work once your `settings.json` holds them. An assistant can do the merge for you; `BOOTSTRAP.md`, step 4, tells it how.

To replace your `settings.json` with the kit's version, run the installer with `--replace-settings`. It keeps a backup.

An option the installer does not know stops it with status 2 before anything is changed.

## Verify

1. Start a new Claude Code session and run `/memory`: the user memory should show `CLAUDE.md` with `AGENTS.md` imported.
2. Run `/hooks`: two `PreToolUse` hooks and one `UserPromptSubmit` hook should be listed.
3. Ask Claude to write a file containing an em dash: the write should be blocked with the claude-ready message.

## Requirements and notes

- The hooks need `jq` or `python3` to read their input. Without either they allow every call, and the installer warns you.
- Install `jq` with `brew install jq` if `python3` is not set up (it comes with the Xcode command line tools).
- Cloud sessions on claude.ai/code do not read these files. Use the `project/_REPO_/` files for repositories you open there.
- The em dash hook can be bypassed for one session with `CLAUDE_ALLOW_EM_DASH=1`, for example when editing a third-party file you must not change.
- The attribution hook also blocks commits whose author or committer email is not a GitHub noreply address. For a repository that needs another address, bypass it for one session with `CLAUDE_ALLOW_ANY_EMAIL=1`.
- The build reminder hook only adds context and never blocks. Turn it off for one session with `CLAUDE_SKIP_BUILD_REMINDER=1`.
- `settings.json` denies reads of common secret files (`.env`, SSH and cloud credentials, private keys). Remove entries you need.
