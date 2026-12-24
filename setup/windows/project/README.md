# Project files

The folder `_REPO_` holds everything a repository gets, laid out exactly where each file belongs. `_REPO_` stands for the root of your repository.

```
project/
  install.ps1
  _REPO_/                         = <repo>
    AGENTS.md                     the project's specifics and the working rules, for every coding agent
    CLAUDE.md                     imports AGENTS.md, adds what is specific to Claude Code
    .env.example                  names of the settings, without values
    .gitignore
    .github/workflows/checks.yml  the check commands, run on every push
    .claude/
      settings.json               attribution off, permissions, the five hooks
      hooks/
        session-start.mjs         installs dependencies in a cloud session, prints the state
        guard-push.mjs            a push to a production branch asks first, and names a missing security test round
        block-attribution.mjs     blocks AI attribution in commits and pull requests
        check-text.mjs            reports a house-style violation in a written file
        stop-check.mjs            reports uncommitted or unpushed work at the end of a turn
      skills/
        engineering-manager/ project-manager/ product-manager/ security-architect/
        qa-analyst/ release-manager/ technical-writer/              each with a SKILL.md
    docs/
      HANDOVER.md                 where the project stands, what is next, what waits for the owner
      PROCESS.md                  how the work is done
      DEVELOPMENT.md              setup, commands, branches and releases, identifiers
      QA.md                       what a release has to pass, and the record of every round
      SECURITY.md                 the security specification: controls, their status, the owner's decisions
      SECURITY_TESTS.md           the dedicated security test round: rules and the record of every round
      LAUNCH.md                   the launch checklist: eleven points, each with its verdict
      spec/
        spec.md                   what the product must do
        design.md                 how it is built and why
        build-plan.md             the milestones
```

These are the files to commit in any repository you open in cloud sessions on claude.ai/code, because cloud sessions read only what is committed.

## Install

```powershell
.\install.ps1 -DryRun -Repo C:\path\to\your\repo
```

```powershell
.\install.ps1 -Repo C:\path\to\your\repo
```

The installer never overwrites a file that exists. It reports such files so that you can merge them by hand. `-Repo` is a named parameter: a bare path, or an argument the installer does not know, stops it before anything is changed.

Then:

1. Fill in every `<...>` placeholder in `AGENTS.md` and under `docs/`.
2. Replace the `{{GIT_NAME}}`, `{{GIT_EMAIL}}`, `{{SIGNATURE}}` and `{{SIGNATURE_B64}}` placeholders in `AGENTS.md` with your own values.
3. Put the project's own check commands into the allow list of `.claude/settings.json`.
4. Test a hook, then commit:

```powershell
'{"tool_input":{"command":"git push origin HEAD:main"}}' | node .claude\hooks\guard-push.mjs
```

The plugin does all of this for you with one command, `/vibe-ready:build`: in an empty folder it starts a new project, and in a folder that already holds a project it calls the CTO (`/vibe-ready:cto`), who compares first and changes a file only after you agreed to it.

## Notes

- The hooks are Node scripts registered in exec form, so the files in this folder are the same on Linux, macOS and Windows. Node must be installed.
- With the user-level files installed too, Claude Code loads the working rules twice. That only costs a little context.
- In a monorepo, add a smaller `AGENTS.md` in each package. The file closest to the edited code wins.
- Gemini CLI reads `GEMINI.md` by default. Point it at `AGENTS.md` with `{"contextFileName": "AGENTS.md"}` in `.gemini/settings.json`. Aider: add `read: AGENTS.md` to `.aider.conf.yml`.

These files are written by `scripts/sync.mjs` from `plugins/vibe-ready/templates/project`. Change them there.

> The installer `install.ps1` has not been run on Windows itself. Use `-DryRun` first.
