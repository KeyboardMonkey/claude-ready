#!/usr/bin/env bash
# claude-ready project installer.
# Copies the files under _REPO_/ into a repository, keeping the folder layout.
# A file that already exists in the repository is never overwritten: it is reported, and you merge it by hand.
# Usage: ./install.sh [--dry-run] <path to the repository>
#   --dry-run   show what would happen, change nothing. It may stand before or after the path.
# Any other argument that starts with a dash stops the installer with status 2 before anything is changed.
set -euo pipefail

usage="usage: install.sh [--dry-run] <path to the repository>"
here="$(cd "$(dirname "$0")" && pwd)"
src="$here/_REPO_"
dry=0; repo=""
refuse() { echo "$1" >&2; echo "$usage" >&2; exit 2; }
for arg in "$@"; do
  case "$arg" in
    --dry-run) dry=1 ;;
    -*) refuse "unknown option: $arg" ;;
    *) [ -z "$repo" ] || refuse "more than one path given: $repo and $arg"; repo="$arg" ;;
  esac
done
[ -n "$repo" ] || refuse "no path to a repository given"
[ -d "$repo" ] || { echo "not a folder: $repo" >&2; exit 2; }
repo="$(cd "$repo" && pwd)"

installed=0; kept=0
while IFS= read -r -d '' from; do
  rel="${from#"$src"/}"
  to="$repo/$rel"
  if [ -e "$to" ]; then
    if cmp -s "$from" "$to"; then continue; fi
    echo "kept:       $rel exists and differs. Compare it with $from and merge by hand."
    kept=$((kept+1))
    continue
  fi
  if [ "$dry" -eq 1 ]; then echo "would install: $rel"; continue; fi
  mkdir -p "$(dirname "$to")"
  cp "$from" "$to"
  echo "installed:  $rel"
  installed=$((installed+1))
done < <(find "$src" -type f -print0 | sort -z)

if [ "$dry" -eq 1 ]; then
  echo "dry run: nothing was changed. $kept existing file(s) differ and would be kept."
  exit 0
fi
echo "done: $installed installed, $kept kept."
echo "next: fill in the <...> placeholders in AGENTS.md and docs/, replace the {{...}} identity placeholders, test a hook with"
echo "  echo '{\"tool_input\":{\"command\":\"git push origin HEAD:main\"}}' | node .claude/hooks/guard-push.mjs"
echo "and commit."
