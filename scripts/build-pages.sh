#!/usr/bin/env bash
# Package the existing static site for Cloudflare Pages; never edit source assets.
set -euo pipefail

out=dist
mkdir -p "$out"
while IFS= read -r -d '' path; do
  case "$path" in
    .gitignore|.github/*|AGENTS.md|CLAUDE.md|screenshot.mjs|serve.mjs|scripts/*|dist/*|node_modules/*|.env*|*/.env*) continue ;;
    brand_assets/0410.mp4) continue ;;
  esac
  mkdir -p "$out/$(dirname "$path")"
  cp -- "$path" "$out/$path"
done < <(git ls-files -z)

# The previous hero video stays in Git history/source, but is no longer a public asset.
# Remove only any stale copy from a previous generated deployment directory.
rm -f -- "$out/brand_assets/0410.mp4"

# Fail closed if a required route or an oversized upload is detected.
for required in index.html apply.html terms.html beste-marketing-expert-lommel/index.html site.css site.js robots.txt sitemap.xml favicon.svg; do
  test -s "$out/$required"
done
oversized=$(find "$out" -type f -size +26214400c -print -quit)
if [ -n "$oversized" ]; then
  echo "Cloudflare Pages asset exceeds 25 MiB: $oversized" >&2
  exit 1
fi
printf 'Deployment package complete (unused video excluded).\n'
