#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 || ! -d "$1" ]]; then
  printf 'Usage: bash scripts/archive-release.sh <existing-output-directory>\n' >&2
  exit 1
fi

output=$(cd "$1" && pwd -P)
repo=$(git rev-parse --show-toplevel)
cd "$repo"
case "$output/" in
  "$repo/"*) printf 'Choose a directory outside the checkout.\n' >&2; exit 1 ;;
esac
if [[ -n $(git status --short --untracked-files=normal) ]]; then
  printf 'Use a clean checkout of the tested release commit.\n' >&2
  exit 1
fi

revision=$(git rev-parse HEAD)
npm run build
artifact=$(mktemp -d "$output/foodloop-${revision:0:12}.XXXXXXXX")
(
  cd "$artifact"
  tar -czf dist.tar.gz -C "$repo" dist
  sha256sum dist.tar.gz > SHA256SUMS
  printf '%s\n' "$revision" > COMMIT
)
printf 'Release archive saved in %s\n' "$artifact"
