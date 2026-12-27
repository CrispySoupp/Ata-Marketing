#!/usr/bin/env bash
# Package tracked public assets only; leave internal instructions and design references private.
set -euo pipefail

out=dist
rm -rf -- "$out"
mkdir -p "$out"
while IFS= read -r -d '' path; do
  case "$path" in
    .gitignore|.github/*|.claude/*|AGENTS.md|CLAUDE.md|scripts/*|functions/*|dist/*|node_modules/*|.env*|*/.env*) continue ;;
    brand_assets/ata_marketing_brand_guidelines.html|brand_assets/0410.mp4) continue ;;
    google-ads/*) continue ;;
  esac
  mkdir -p "$out/$(dirname "$path")"
  cp -- "$path" "$out/$path"
done < <(git ls-files -z)

for required in index.html en/index.html apply.html terms.html 404.html privacy.html cookies.html beste-marketing-expert-lommel/index.html google-maps-optimalisatie/index.html seo-lommel/index.html ai-seo-geo/index.html webdesign-lommel/index.html prijzen/index.html over-atilla-kilicarslan/index.html cases/jasmin-laser-ontharing/index.html niet-zichtbaar-op-google-maps/index.html website-zonder-aanvragen/index.html chatgpt-noemt-mijn-bedrijf-niet/index.html wat-kost-lokale-seo/index.html marketing-freelancer-of-bureau/index.html design.css site.css site.js form-send.js detail.css navigation.css navigation.js analytics.js premium.css motion.js robots.txt sitemap.xml favicon.svg; do
  test -s "$out/$required"
done
oversized=$(find "$out" -type f -size +26214400c -print -quit)
if [ -n "$oversized" ]; then
  echo "Cloudflare Pages asset exceeds 25 MiB: $oversized" >&2
  exit 1
fi
if grep -rlF '{{' "$out" --include='*.html' --include='*.xml'; then
  echo "Unfilled placeholder found in deployment package" >&2
  exit 1
fi
python3 scripts/check-site.py "$out"
printf 'Deployment package complete.\n'
