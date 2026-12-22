# claude.ai (web, desktop and mobile apps)

The claude.ai apps cannot read files or run hooks, so the rules travel as text. [`instructions.md`](./instructions.md) is the condensed version of `AGENTS.md` for the account-wide instructions field.

## Install

1. Open claude.ai, click your initials in the lower left, then **Settings** and **Your Claude** (called **Account** in the older settings layout).
2. Paste the contents of `instructions.md` into the instructions for Claude field and save.

Source: [Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features). Menu labels can differ between settings layouts.

## What differs from the file-based setup

| Rule | Local and cloud Claude Code | claude.ai |
| --- | --- | --- |
| No em dashes, no AI attribution, noreply commit email | Local: blocked by the user-level hooks. Cloud: AI attribution blocked, an em dash in a written file reported, the commit address by rule only | Instruction only |
| Build workflow reminder | Hook adds it when a prompt starts a build | Instruction only |
| Spec location | `docs/spec/` in the repository | A Claude Project, Docs or artifacts |
| Running a project | Skills and hooks in the repository | Instruction only; the assistant reads `BOOTSTRAP.md` of this repository when asked to start a project |
| Project context | `AGENTS.md` Project section | Project instructions (paid plans) |

## Keeping it in sync

`instructions.md` restates `AGENTS.md` sections 1 to 11 and the hard rules in fewer words. When you change a rule in `AGENTS.md`, change it here too, then paste the new text into claude.ai.

## Before pasting

Fill your own values into the three identity placeholders of `instructions.md`: `{{SIGNATURE}}`, `{{GIT_NAME}}` and `{{GIT_EMAIL}}`. A placeholder that is left tells the assistant to ask you once. If you do not sign your files, put the line "No signature is set: do not sign files and do not ask again." in place of the signature rule.

## Other assistants

The same text works in the custom instructions field of other chat assistants, ChatGPT among them. They follow it as text; nothing is enforced.
