#!/usr/bin/env bash
# Syed Ishaq B. | ishaqzafar.com
# claude-ready global installer for Linux.
# Copies the files under home/_USER_/ into your home directory and writes your own
# commit identity and signature into the rules.
# It never replaces your own settings without saying so:
#   settings.json   an existing file is kept as it is. The kit's version is written beside it as
#                   settings.claude-ready.json, for you to merge. --replace-settings replaces it, with a backup.
#   CLAUDE.md       an existing file keeps your text. The kit's text is added below it once, with a backup.
#   other files     an existing file that differs is backed up as <file>.bak.<timestamp> and replaced.
# Usage: ./install.sh [--dry-run] [--name <git user>] [--email <noreply address>] [--signature <text>] [--replace-settings]
#   --dry-run            show for each file what would happen, change nothing
#   --name               the user name for commits, for example your GitHub user name
#   --email              the address for commits: your GitHub noreply address, ID+USERNAME@users.noreply.github.com
#   --signature          optional line that signs generated files, for example "Your Name | your-site.example".
#                        An empty text ("") records that you want no signature.
#   --replace-settings   replace an existing settings.json with the kit's version and keep a backup
# Values that are not given are asked for when the installer runs in a terminal.
# An option that is not listed here stops the installer with status 2 before anything is changed.
set -euo pipefail

usage="usage: install.sh [--dry-run] [--name <git user>] [--email <noreply address>] [--signature <text>] [--replace-settings]"
here="$(cd "$(dirname "$0")" && pwd)"
src="$here/home/_USER_"
dry=0; name=""; email=""; signature=""; signature_set=0; replace_settings=0
refuse() { echo "$1" >&2; echo "$usage" >&2; exit 2; }
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) dry=1 ;;
    --replace-settings) replace_settings=1 ;;
    --name) [ $# -ge 2 ] || refuse "missing value for $1"; name="$2"; shift ;;
    --email) [ $# -ge 2 ] || refuse "missing value for $1"; email="$2"; shift ;;
    --signature) [ $# -ge 2 ] || refuse "missing value for $1"; signature="$2"; signature_set=1; shift ;;
    *) refuse "unknown option: $1" ;;
  esac
  shift
done
stamp="$(date +%Y%m%d-%H%M%S)"
nl=$'\n'
settings_kept=0
marker='<!-- claude-ready: the text below this line was added by the claude-ready installer -->'
no_signature='No signature is set: do not sign files and do not ask again.'

if [ "$dry" -eq 0 ] && [ -t 0 ]; then
  [ -n "$name" ] || read -r -p "User name for commits (your GitHub user name): " name
  [ -n "$email" ] || read -r -p "Address for commits (GitHub noreply, ID+USERNAME@users.noreply.github.com): " email
  if [ "$signature_set" -eq 0 ]; then
    read -r -p "Signature for generated files (empty for none): " signature
    signature_set=1
  fi
fi
case "$email" in
  ""|*@users.noreply.github.com) ;;
  *) echo "note: $email is not a GitHub noreply address. The attribution hook blocks commits from other addresses unless CLAUDE_ALLOW_ANY_EMAIL=1 is set." ;;
esac

# Reads a file into $content, with its trailing newlines.
read_file() { content="$(cat "$1"; printf x)"; content="${content%x}"; }

# Keeps a copy of a file beside it. An earlier backup is never overwritten.
backup() {
  local to="$1.bak.$stamp" n=1
  while [ -e "$to" ]; do n=$((n+1)); to="$1.bak.$stamp.$n"; done
  cp "$1" "$to"
  echo "backed up:  $1 -> $to"
}

# Writes a text to a file. A file that exists and differs is backed up first.
put() { # target text
  local to="$1" text="$2"
  if [ -e "$to" ]; then
    read_file "$to"
    if [ "$content" = "$text" ]; then echo "unchanged:  $to"; return 0; fi
    if [ "$dry" -eq 1 ]; then echo "would replace (backup kept): $to"; return 0; fi
    backup "$to"
    printf '%s' "$text" > "$to"
    echo "replaced:   $to"
    return 0
  fi
  if [ "$dry" -eq 1 ]; then echo "would install: $to"; return 0; fi
  mkdir -p "$(dirname "$to")"
  printf '%s' "$text" > "$to"
  echo "installed:  $to"
}

# Reads a rules file into $text and writes the identity into it. A value that was not given stays a
# placeholder, and the rules tell the agent to ask for it. A signature given as an empty text puts one
# sentence in place of the signature rules, so that no session asks again.
# Newer Bash versions read "&" in a replacement as "the matched text"; there it is escaped.
esc() { if shopt -q patsub_replacement 2>/dev/null; then printf '%s' "${1//&/\\&}"; else printf '%s' "$1"; fi; }
personalise() {
  local b64 n e s head tail
  read_file "$1"; text="$content"
  n="$(esc "$name")"; e="$(esc "$email")"; s="$(esc "$signature")"
  if [ -n "$name" ]; then text="${text//\{\{GIT_NAME\}\}/$n}"; fi
  if [ -n "$email" ]; then text="${text//\{\{GIT_EMAIL\}\}/$e}"; fi
  if [ -n "$signature" ]; then
    b64="$(printf '%s' "$signature" | base64 | tr -d '\n')"
    text="${text//\{\{SIGNATURE\}\}/$s}"
    text="${text//\{\{SIGNATURE_B64\}\}/$b64}"
  elif [ "$signature_set" -eq 1 ]; then
    case "$text" in
      *"### Signature"*"$nl## 6. "*)
        head=${text%%"### Signature"*}
        tail=${text#*"$nl## 6. "}
        text="${head}### Signature${nl}${nl}${no_signature}${nl}${nl}## 6. ${tail}"
        ;;
    esac
  fi
}

# settings.json: a file of your own is never replaced unless --replace-settings was given.
install_settings() {
  local to="$HOME/.claude/settings.json" side="$HOME/.claude/settings.claude-ready.json" kit
  read_file "$src/.claude/settings.json"; kit="$content"
  if [ ! -e "$to" ] || [ "$replace_settings" -eq 1 ]; then put "$to" "$kit"; return 0; fi
  read_file "$to"
  if [ "$content" = "$kit" ]; then echo "unchanged:  $to"; return 0; fi
  if [ "$dry" -eq 1 ]; then echo "would keep yours and write settings.claude-ready.json: $to"; return 0; fi
  printf '%s' "$kit" > "$side"
  settings_kept=1
  echo "kept:       $to is your own file and was not changed. The kit's settings are beside it: $side"
  echo "merge:      add the keys of settings.claude-ready.json that your settings.json lacks (attribution, the permission entries, the three hooks). Never remove a key you already have."
}

# CLAUDE.md: your own text stays, and the kit's text is added below it once.
install_claude_md() {
  local to="$HOME/.claude/CLAUDE.md" kit
  read_file "$src/.claude/CLAUDE.md"; kit="$content"
  if [ ! -e "$to" ]; then put "$to" "$kit"; return 0; fi
  read_file "$to"
  if [ "$content" = "$kit" ]; then echo "unchanged:  $to"; return 0; fi
  # The kit's text was added on an earlier run.
  case "$content" in *"$marker"*) echo "unchanged:  $to"; return 0 ;; esac
  # The file is an earlier version of the kit's own file: it begins with the kit's title line.
  if [ "${content%%"$nl"*}" = "${kit%%"$nl"*}" ]; then put "$to" "$kit"; return 0; fi
  if [ "$dry" -eq 1 ]; then echo "would append to yours (backup kept): $to"; return 0; fi
  backup "$to"
  case "$content" in *"$nl") ;; *) content="$content$nl" ;; esac
  printf '%s\n%s\n\n%s' "$content" "$marker" "$kit" > "$to"
  echo "appended:   $to keeps your text. The kit's text was added below it."
}

install_claude_md
personalise "$src/.claude/AGENTS.md"; agents="$text"
put "$HOME/.claude/AGENTS.md" "$agents"
install_settings
personalise "$src/.codex/AGENTS.md"
put "$HOME/.codex/AGENTS.md" "$text"
for hook in "$src"/.claude/hooks/*.sh; do
  read_file "$hook"
  put "$HOME/.claude/hooks/$(basename "$hook")" "$content"
  [ "$dry" -eq 1 ] || chmod +x "$HOME/.claude/hooks/$(basename "$hook")"
done

if ! command -v jq >/dev/null 2>&1 && ! command -v python3 >/dev/null 2>&1; then
  echo "warning: neither jq nor python3 found. The hooks need one of them and will allow every call until you install one."
fi
if [ "$dry" -eq 1 ]; then
  echo "dry run: nothing was changed. Run the installer again without --dry-run to install."
  exit 0
fi
case "$agents" in *'{{'*)
  echo "note: some identity values were not given. They stay as {{placeholders}} in ~/.claude/AGENTS.md, and the agent will ask for them. Run the installer again with --name, --email and --signature to set them." ;;
esac
if [ "$settings_kept" -eq 1 ]; then
  echo "done. The three hooks work once your settings.json holds them. After the merge, start a new Claude Code session and run /hooks to confirm that they are listed (two PreToolUse, one UserPromptSubmit)."
else
  echo "done. Start a new Claude Code session and run /hooks to confirm the three hooks are listed (two PreToolUse, one UserPromptSubmit)."
fi

# sig: U3llZCBJc2hhcSBCLiB8IGlzaGFxemFmYXIuY29t
