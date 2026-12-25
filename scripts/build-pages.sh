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

source_video=brand_assets/0410.mp4
target_video="$out/$source_video"
limit=$((24 * 1024 * 1024))
test -s "$source_video"
mkdir -p "$(dirname "$target_video")"
if [ "$(wc -c < "$source_video")" -le "$limit" ]; then
  cp -- "$source_video" "$target_video"
else
  if command -v ffmpeg >/dev/null 2>&1; then
    ffmpeg_bin=$(command -v ffmpeg)
  else
    # Use a pinned wheel containing the FFmpeg binary if the image has no FFmpeg.
    tools_dir=$(mktemp -d)
    python3 -m pip install --quiet --disable-pip-version-check --only-binary=:all: --no-deps --target "$tools_dir" imageio-ffmpeg==0.6.0
    ffmpeg_bin=$(PYTHONPATH="$tools_dir" python3 -c 'import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())')
  fi
  for quality in 21 24 27 30 33; do
    "$ffmpeg_bin" -hide_banner -loglevel error -nostdin -y -i "$source_video" \
      -map 0:v:0 -map '0:a:0?' -c:v libx264 -preset veryfast -crf "$quality" \
      -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "$target_video"
    if [ "$(wc -c < "$target_video")" -le "$limit" ]; then
      break
    fi
  done
  test -s "$target_video"
  if [ "$(wc -c < "$target_video")" -gt "$limit" ]; then
    echo "Hero video still exceeds safe upload size; stop rather than deploy a broken site." >&2
    exit 1
  fi
fi

# Fail closed if a required route or an oversized upload is detected.
for required in index.html apply.html terms.html beste-marketing-expert-lommel/index.html site.css site.js robots.txt sitemap.xml favicon.svg brand_assets/0410.mp4; do
  test -s "$out/$required"
done
oversized=$(find "$out" -type f -size +26214400c -print -quit)
if [ -n "$oversized" ]; then
  echo "Cloudflare Pages asset exceeds 25 MiB: $oversized" >&2
  exit 1
fi
printf 'Deployment package complete; hero video: %s bytes\n' "$(wc -c < "$target_video")"
