#!/usr/bin/env bash
# Optimises a finished hero video for the web.
#   Input : public/media/hero/<source>.webm   (default: hero_dec_16.webm — left untouched)
#   Output: public/media/hero/hero.webm  (VP9, primary)
#           public/media/hero/hero.mp4   (H.264, fallback for older Safari)
# Audio is dropped (the hero video always plays muted).
# Usage: bash scripts/optimize-hero.sh [source-file-name]
set -euo pipefail
cd "$(dirname "$0")/../public/media/hero"

SRC=${1:-hero_dec_16.webm}
[ -f "$SRC" ] || { echo "missing $SRC" >&2; exit 1; }

# keep 1080p / source frame rate; cap anything larger at 1920 wide
SCALE="scale='min(1920,iw)':-2:flags=lanczos,format=yuv420p"

# VP9, two-pass constrained quality
ffmpeg -v error -y -i "$SRC" -an -vf "$SCALE" -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 \
  -deadline good -cpu-used 2 -pass 1 -passlogfile /tmp/hero-vp9 -f null /dev/null
ffmpeg -v error -y -i "$SRC" -an -vf "$SCALE" -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 \
  -deadline good -cpu-used 2 -pass 2 -passlogfile /tmp/hero-vp9 hero.webm
rm -f /tmp/hero-vp9*.log

# H.264 for Safari < 17 / older devices; faststart so playback begins before full download
ffmpeg -v error -y -i "$SRC" -an -vf "$SCALE" -c:v libx264 -preset slow -crf 29 \
  -profile:v high -movflags +faststart hero.mp4

ls -lh "$SRC" hero.webm hero.mp4
