# Global files

These files go in your home directory. Claude Code reads them in every local session (terminal, desktop app, IDE). Codex CLI reads `~/.codex/AGENTS.md`.

> The PowerShell hooks passed the repository's test suite (`setup/tests/hooks.test.sh`) under PowerShell 7.4.6 on Linux at an earlier date; they have not been run since the last change. The installer was changed on 22 December 2026 and has not been run since. Neither has been run on Windows itself, so run the dry run first, read what it says for each file, and check `/hooks` plus one test edit after installing.

## Layout

`_USER_` stands for your user folder. Everything under it mirrors where the file belongs on disk.

```
global/
  install.ps1
  Users/_USER_/                 = %USERPROFILE%  (C:\Users\<you>)
    .claude/
      CLAUDE.md                 Claude Code global memory, imports AGENTS.md
      AGENTS.md                 the shared rules
      settings.json             attribution off, permissions, hooks
      hooks/
        block-em-dash.ps1
        block-attribution.ps1
        build-workflow-reminder.ps1
    .codex/
      AGENTS.md                 Codex CLI global rules (same text)
```

## Install

```powershell
git clone https://github.com/KeyboardMonkey/claude-ready.git
cd claude-ready\setup\windows\global
.\install.ps1 -DryRun   # preview
.\install.ps1 -Name "<github user>" -Email "<ID+user@users.noreply.github.com>" -Signature "<optional>"   # install
```

The installer writes your own commit identity and signature into the rules. Without the options it asks for them; a value you leave out stays a `{{placeholder}}` and the agent will ask you for it. A signature given as an empty text (`-Signature ""`) records that you want none, and no session asks again. The commit address should be your GitHub noreply address (GitHub, Settings, Emails).

If PowerShell refuses to run the script, allow local scripts for your user first:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### Files you already have

The installer does not replace your own settings without saying so. The dry run names for each file what would happen, and changes nothing.

| The dry run says | What the installer then does |
| --- | --- |
| `would install` | The file does not exist yet. It is written. |
| `would replace (backup kept)` | `AGENTS.md` or a hook exists and differs. The previous file stays beside it as `<file>.bak.<timestamp>`, and the kit's file takes its place. |
| `would keep yours and write settings.claude-ready.json` | You have a `settings.json` of your own. It stays untouched. The kit's settings are written beside it as `%USERPROFILE%\.claude\settings.claude-ready.json`. |
| `would append to yours (backup kept)` | You have a `CLAUDE.md` of your own. Your text stays, and the kit's text is added below it under one marker line. A second run does not add it again. The previous file is kept as a backup. |
| `unchanged` | The file already holds the kit's content. |

When the installer kept your `settings.json`, merge the side file into it: add the keys it lacks (`attribution`, the entries of `permissions.deny` and `permissions.ask`, the three hooks) and remove none of your own, for example `enabledPlugins`. The hooks work once your `settings.json` holds them. An assistant can do the merge for you; `BOOTSTRAP.md`, step 4, tells it how.

To replace your `settings.json` with the kit's version, run the installer with `-ReplaceSettings`. It keeps a backup.

An argument the installer does not know stops it before anything is changed. Its options are named parameters: `--dry-run` is refused, `-DryRun` is the spelling.

## Verify

1. Start a new Claude Code session and run `/memory`: the user memory should show `CLAUDE.md` with `AGENTS.md` imported.
2. Run `/hooks`: two `PreToolUse` hooks and one `UserPromptSubmit` hook should be listed.
3. Ask Claude to write a file containing an em dash: the write should be blocked with the claude-ready message.

## Requirements and notes

- The hooks run with `"shell": "powershell"`, which Claude Code starts as PowerShell 7 (`pwsh`). Install PowerShell 7 if you only have Windows PowerShell 5.1.
- If you run Claude Code through Git Bash, the bash hooks from `setup/linux/global` also work on Windows.
- Cloud sessions on claude.ai/code do not read these files. Use the `project/_REPO_/` files for repositories you open there.
- The em dash hook can be bypassed for one session with `CLAUDE_ALLOW_EM_DASH=1`, for example when editing a third-party file you must not change.
- The attribution hook also blocks commits whose author or committer email is not a GitHub noreply address. For a repository that needs another address, bypass it for one session with `CLAUDE_ALLOW_ANY_EMAIL=1`.
- The build reminder hook only adds context and never blocks. Turn it off for one session with `CLAUDE_SKIP_BUILD_REMINDER=1`.
- `settings.json` denies reads of common secret files (`.env`, SSH and cloud credentials, private keys). Remove entries you need.
