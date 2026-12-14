#!/bin/bash
# Grade and export one approved master to WebP for the site.
# Usage: scripts/revamp/export-images.sh <master.png> <public/images/... .webp> [max width] [quality]
# Grade: a light neutral pull (DIRECTION.md, realism standard: no orange filter).
# next/image builds the srcset from this file, so one source per slot is enough.
set -euo pipefail
src="$1"; out="$2"; w="${3:-1024}"; q="${4:-80}"
mkdir -p "$(dirname "$out")"
tmp="$(mktemp -t teasel).png"
ffmpeg -loglevel error -y -i "$src" \
  -vf "colortemperature=temperature=5600:mix=0.35,eq=saturation=0.92,scale='min($w,iw)':-2:flags=lanczos" \
  "$tmp"
cwebp -quiet -q "$q" -m 6 -metadata none "$tmp" -o "$out"
rm -f "$tmp"
printf '%s %s KB\n' "$out" "$(( $(stat -f %z "$out") / 1024 ))"
