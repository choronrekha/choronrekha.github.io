#!/usr/bin/env bash
# Build and publish dist/ to the gh-pages branch of origin (GitHub Pages, branch source).
# Run only after the site has been checked locally and the owners have approved publishing.
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll   # Astro emits _astro/; Jekyll would hide underscore folders
tmp=$(mktemp -d)
cp -r dist/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$(git -C "$OLDPWD" remote get-url origin)" gh-pages
rm -rf "$tmp"
echo "Published gh-pages"
