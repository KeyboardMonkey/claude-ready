# Claude Code: instructions for this repository

@AGENTS.md

## Claude-specific

- Questions: use the AskUserQuestion tool, multiple choice, recommended option first.
- Attribution is switched off in `.claude/settings.json`. Do not add attribution lines by hand.
- The hooks in `.claude/hooks` are the same scripts the kit gives to every project: a push to `main` asks first, AI attribution in a commit is denied, an em dash in a written file is reported, uncommitted or unpushed work is reported at the end of a turn. Do not work around a hook.
- Validate the plugin with the `claude` command line before pushing a change to it.
