#!/usr/bin/env bash
# Package tracked public assets only; leave internal instructions and design references private.
set -euo pipefail

out=dist
rm -rf -- "$out"
mkdir -p "$out"
while IFS= read -r -d '' path; do
  case "$path" in
    .gitignore|.github/*|.claude/*|AGENTS.md|CLAUDE.md|scripts/*|dist/*|node_modules/*|.env*|*/.env*) continue ;;
    brand_assets/ata_marketing_brand_guidelines.html|brand_assets/0410.mp4) continue ;;
  esac
  mkdir -p "$out/$(dirname "$path")"
  cp -- "$path" "$out/$path"
done < <(git ls-files -z)

for required in index.html apply.html terms.html beste-marketing-expert-lommel/index.html site.css site.js robots.txt sitemap.xml favicon.svg; do
  test -s "$out/$required"
done
oversized=$(find "$out" -type f -size +26214400c -print -quit)
if [ -n "$oversized" ]; then
  echo "Cloudflare Pages asset exceeds 25 MiB: $oversized" >&2
  exit 1
fi
printf 'Deployment package complete.\n'
