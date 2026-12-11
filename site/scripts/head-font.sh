#!/usr/bin/env bash
# Rebuilds public/fonts/mimikyu-head-*.woff2: IBM Plex Sans KR (OFL, google/fonts ofl/ibmplexsanskr),
# subset to the glyphs in scripts/head-glyphs.txt and renamed "Mimikyu Head" (Plex is a reserved font name).
# Add any new headline text to head-glyphs.txt, then run this.
set -euo pipefail
site="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
base="https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsanskr"
curl -fsSL -o "$site/public/fonts/OFL.txt" "$base/OFL.txt"
cat > "$tmp/rename.py" <<'PY'
import sys
from fontTools.ttLib import TTFont
src, dst, style = sys.argv[1:4]
f = TTFont(src)
for rec in f["name"].names:
    if rec.nameID in (1, 16): rec.string = "Mimikyu Head"
    elif rec.nameID == 4: rec.string = f"Mimikyu Head {style}"
    elif rec.nameID == 6: rec.string = f"MimikyuHead-{style}"
    elif rec.nameID == 3: rec.string = f"MimikyuHead-{style}-subset"
f.save(dst)
PY
for pair in Regular:400 Medium:500 SemiBold:600; do
  style="${pair%%:*}"; weight="${pair##*:}"
  curl -fsSL -o "$tmp/$style.ttf" "$base/IBMPlexSansKR-$style.ttf"
  uvx --from fonttools --with brotli pyftsubset "$tmp/$style.ttf" --text-file="$site/scripts/head-glyphs.txt" \
    --layout-features='*' --flavor=woff2 --output-file="$tmp/$style.woff2"
  uvx --from fonttools --with brotli python -I "$tmp/rename.py" "$tmp/$style.woff2" "$site/public/fonts/mimikyu-head-$weight.woff2" "$style"
done
ls -la "$site/public/fonts"
