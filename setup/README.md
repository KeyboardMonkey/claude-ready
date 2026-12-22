# Setup

| Folder | What it holds |
| --- | --- |
| [`linux/`](./linux/) | Global files for `~` with `install.sh`, and project files to copy into a repository |
| [`mac/`](./mac/) | The same for macOS |
| [`windows/`](./windows/) | The same for Windows, with PowerShell hooks and `install.ps1` |
| [`web/`](./web/) | The instruction set to paste into claude.ai (web, desktop and mobile apps) |
| [`cloud/`](./cloud/) | What a Claude Code cloud session needs, what it reads and what it cannot do |
| [`tests/`](./tests/) | `hooks.test.sh` for the user-level hooks (Bash and PowerShell), `project-hooks.test.mjs` for the project hooks (Node) and `installers.test.mjs` for the Bash installers |

Install the global files once per machine, install the project files into each repository, and paste the web instructions into the chat apps. Each folder's README has the steps. Under `global/` and `project/` the folders mirror the real paths on disk: `_USER_` stands for your user folder, `_REPO_` for a repository.
