#!/usr/bin/env bash
# Creates a new annotated release tag after passing tests and pushes to origin.
# Usage:
#   ./scripts/tag.sh             -> auto-bumps patch version (e.g. v11.0.0 -> v11.0.1)
#   ./scripts/tag.sh v11.1.0     -> uses explicit tag name
set -euo pipefail

cd "$(dirname "$0")/.."

if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "Error: working tree has uncommitted changes. Commit first." >&2
  exit 1
fi

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ "$BRANCH" != "main" ]]; then
  echo "Error: switch to main before tagging (current: $BRANCH)." >&2
  exit 1
fi

if [[ $# -ge 1 ]]; then
  NEW_TAG="$1"
else
  LAST_TAG="$(git tag -l 'v[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | head -n1 || true)"
  if [[ -z "$LAST_TAG" ]]; then
    NEW_TAG="v11.0.0"
  else
    BASE="${LAST_TAG#v}"
    IFS='.' read -r MAJ MIN PAT <<< "$BASE"
    NEW_TAG="v${MAJ}.${MIN}.$((PAT + 1))"
  fi
fi

if git rev-parse "$NEW_TAG" >/dev/null 2>&1; then
  echo "Error: tag $NEW_TAG already exists." >&2
  exit 1
fi

echo "[tag.sh] Running test suite..."
npm test

echo "[tag.sh] Creating tag $NEW_TAG..."
git tag -a "$NEW_TAG" -m "Release $NEW_TAG"

echo "[tag.sh] Pushing main and $NEW_TAG to origin..."
git push --atomic origin main "refs/tags/$NEW_TAG"

echo "[tag.sh] Done! cPanel auto-updater will detect $NEW_TAG, notify users (30s countdown), save & update."
