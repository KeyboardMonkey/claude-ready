#!/usr/bin/env bash
# claude-ready project installer.
# Copies the files under _REPO_/ into a repository, keeping the folder layout.
# A file that already exists in the repository is never overwritten: it is reported, and you merge it by hand.
# Usage: ./install.sh [--dry-run] <path to the repository>
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
src="$here/_REPO_"
dry=0
[ "${1:-}" = "--dry-run" ] && { dry=1; shift; }
repo="${1:?usage: install.sh [--dry-run] <path to the repository>}"
[ -d "$repo" ] || { echo "not a folder: $repo"; exit 2; }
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

echo "done: $installed installed, $kept kept."
echo "next: fill in the <...> placeholders in AGENTS.md and docs/, replace the {{...}} identity placeholders, test a hook with"
echo "  echo '{\"tool_input\":{\"command\":\"git push origin HEAD:main\"}}' | node .claude/hooks/guard-push.mjs"
echo "and commit."
