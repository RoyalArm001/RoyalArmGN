#!/usr/bin/env bash
# Called only after verification. Never advance main, move a tag or release a stale run.
set -euo pipefail
commit="$(git rev-parse HEAD)"
[[ "$commit" == "$1" ]] || { echo "Checkout does not match tested commit" >&2; exit 1; }
git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main 'refs/tags/v*:refs/tags/v*'
if [[ "$(git rev-parse origin/main)" != "$commit" ]]; then
  echo "A newer push superseded this run."
  exit 0
fi

latest="$(git tag --sort=-version:refname | awk '/^v[0-9]+\.[0-9]+\.[0-9]+$/ && !found {print; found=1}')"
if [[ -n "$latest" ]]; then
  if [[ "$(git rev-list -1 "$latest")" == "$commit" ]]; then
    echo "Already released as $latest."
    exit 0
  fi
  git merge-base --is-ancestor "$latest" "$commit" || {
    echo "Latest release is outside main history. Refusing an automatic downgrade." >&2
    exit 1
  }
  patch="${latest##*.}"
  tag="${latest%.*}.$((10#$patch + 1))"
else
  tag=v11.0.0
fi
git tag -a "$tag" "$commit" -m "Release $tag"
git push origin "refs/tags/$tag"
echo "Released $tag at $commit."
