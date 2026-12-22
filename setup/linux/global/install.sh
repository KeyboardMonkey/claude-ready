#!/usr/bin/env bash
# Syed Ishaq B. | ishaqzafar.com
# claude-ready global installer for Linux.
# Copies the files under home/_USER_/ into your home directory and writes your own
# commit identity and signature into the rules.
# Existing files that differ are backed up as <file>.bak.<timestamp> first.
# Usage: ./install.sh [--dry-run] [--name <git user>] [--email <noreply address>] [--signature <text>]
#   --dry-run     show what would happen, change nothing
#   --name        the user name for commits, for example your GitHub user name
#   --email       the address for commits: your GitHub noreply address, ID+USERNAME@users.noreply.github.com
#   --signature   optional line that signs generated files, for example "Your Name | your-site.example"
# Values that are not given are asked for when the installer runs in a terminal.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
src="$here/home/_USER_"
dry=0; name=""; email=""; signature=""; signature_set=0
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) dry=1 ;;
    --name) name="${2:-}"; shift ;;
    --email) email="${2:-}"; shift ;;
    --signature) signature="${2:-}"; signature_set=1; shift ;;
    *) echo "unknown option: $1"; exit 2 ;;
  esac
  shift
done
stamp="$(date +%Y%m%d-%H%M%S)"
settings_backed_up=0

if [ "$dry" -eq 0 ] && [ -t 0 ]; then
  [ -n "$name" ] || read -r -p "User name for commits (your GitHub user name): " name
  [ -n "$email" ] || read -r -p "Address for commits (GitHub noreply, ID+USERNAME@users.noreply.github.com): " email
  [ "$signature_set" -eq 1 ] || read -r -p "Signature for generated files (empty for none): " signature
fi
case "$email" in
  ""|*@users.noreply.github.com) ;;
  *) echo "note: $email is not a GitHub noreply address. The attribution hook blocks commits from other addresses unless CLAUDE_ALLOW_ANY_EMAIL=1 is set." ;;
esac

copy() {
  local from="$1" to="$2"
  if [ "$dry" -eq 1 ]; then
    echo "would install: $to"
    return
  fi
  mkdir -p "$(dirname "$to")"
  if [ -e "$to" ] && ! cmp -s "$from" "$to"; then
    cp "$to" "$to.bak.$stamp"
    echo "backed up:  $to -> $to.bak.$stamp"
    case "$to" in */settings.json) settings_backed_up=1 ;; esac
  fi
  cp "$from" "$to"
  echo "installed:  $to"
}

# Writes the identity into a copied rules file. A value that was not given stays a placeholder,
# and the rules tell the agent to ask for it.
# Newer Bash versions read "&" in a replacement as "the matched text"; there it is escaped.
esc() { if shopt -q patsub_replacement 2>/dev/null; then printf '%s' "${1//&/\\&}"; else printf '%s' "$1"; fi; }
personalise() {
  local file="$1" text b64 n e s
  [ "$dry" -eq 1 ] && return
  text="$(cat "$file"; printf x)"; text="${text%x}"
  n="$(esc "$name")"; e="$(esc "$email")"; s="$(esc "$signature")"
  if [ -n "$name" ]; then text="${text//\{\{GIT_NAME\}\}/$n}"; fi
  if [ -n "$email" ]; then text="${text//\{\{GIT_EMAIL\}\}/$e}"; fi
  if [ -n "$signature" ]; then
    b64="$(printf '%s' "$signature" | base64 | tr -d '\n')"
    text="${text//\{\{SIGNATURE\}\}/$s}"
    text="${text//\{\{SIGNATURE_B64\}\}/$b64}"
  fi
  printf '%s' "$text" > "$file"
}

copy "$src/.claude/CLAUDE.md"     "$HOME/.claude/CLAUDE.md"
copy "$src/.claude/AGENTS.md"     "$HOME/.claude/AGENTS.md"
copy "$src/.claude/settings.json" "$HOME/.claude/settings.json"
copy "$src/.codex/AGENTS.md"      "$HOME/.codex/AGENTS.md"
personalise "$HOME/.claude/AGENTS.md"
personalise "$HOME/.codex/AGENTS.md"
for hook in "$src"/.claude/hooks/*.sh; do
  copy "$hook" "$HOME/.claude/hooks/$(basename "$hook")"
  [ "$dry" -eq 1 ] || chmod +x "$HOME/.claude/hooks/$(basename "$hook")"
done

if ! command -v jq >/dev/null 2>&1 && ! command -v python3 >/dev/null 2>&1; then
  echo "warning: neither jq nor python3 found. The hooks need one of them and will allow every call until you install one."
fi
if [ "$dry" -eq 0 ] && grep -q '{{' "$HOME/.claude/AGENTS.md"; then
  echo "note: some identity values were not given. They stay as {{placeholders}} in ~/.claude/AGENTS.md, and the agent will ask for them. Run the installer again with --name, --email and --signature to set them."
fi
if [ "$settings_backed_up" -eq 1 ]; then
  echo "note: your previous settings.json was replaced. Copy any keys you still need from the .bak file into ~/.claude/settings.json."
fi
echo "done. Start a new Claude Code session and run /hooks to confirm the three hooks are listed (two PreToolUse, one UserPromptSubmit)."

# sig: U3llZCBJc2hhcSBCLiB8IGlzaGFxemFmYXIuY29t
