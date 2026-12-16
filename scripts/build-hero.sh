#!/usr/bin/env bash
# Builds the hero reel from the raw clips in media/hero/*.mp4.
# Output (served by Vercel): public/media/hero/hero.webm, hero.mp4 (Safari fallback), hero-poster.jpg
# Usage: bash scripts/build-hero.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=media/hero
OUT=public/media/hero
TMP=$(mktemp -d)
mkdir -p "$OUT"

# clip:start-second — order tells a story: finished home -> crews at work -> finished home
ORDER=(3:0 1:2 8:1 2:3 7:0.5 6:3 9:2 4:4 5:4 10:6)
CUT=3   # seconds per clip

i=0
for item in "${ORDER[@]}"; do
  n=${item%%:*}; ss=${item##*:}
  ffmpeg -v error -y -ss "$ss" -t "$CUT" -i "$SRC/$n.mp4" -an \
    -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,format=yuv420p" \
    -c:v libx264 -preset veryfast -crf 16 "$TMP/$(printf %02d $i).mp4"
  echo "$(printf "file '%s/%02d.mp4'" "$TMP" $i)" >> "$TMP/list.txt"
  i=$((i+1))
done

ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy "$TMP/joined.mp4"

# WebM (VP9) — primary
ffmpeg -v error -y -i "$TMP/joined.mp4" -an -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 -deadline good -cpu-used 4 \
  -pix_fmt yuv420p "$OUT/hero.webm"
# MP4 (H.264) — fallback for older Safari
ffmpeg -v error -y -i "$TMP/joined.mp4" -an -c:v libx264 -preset slow -crf 28 -movflags +faststart \
  -pix_fmt yuv420p "$OUT/hero.mp4"
# Poster frame
ffmpeg -v error -y -ss 1 -i "$TMP/joined.mp4" -frames:v 1 -q:v 4 "$OUT/hero-poster.jpg"

rm -rf "$TMP"
ls -lh "$OUT"
