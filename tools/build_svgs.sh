#!/bin/sh
# Rebuild figs/fig-NN.svg from figs-src/NN-<widget id>.jsx.
#   tools/build_svgs.sh          rebuild all figures
#   tools/build_svgs.sh 05 13    rebuild only fig-05 and fig-13
# Needs node and npx (esbuild is fetched by npx on first run).
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/figs-src"
OUT="$ROOT/figs"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/build_svgs.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT

if [ "$#" -gt 0 ]; then
  files=""
  for n in "$@"; do
    n=$(printf '%02d' "$(expr "$n" + 0)")
    f=$(ls "$SRC/$n"-*.jsx 2>/dev/null | head -1)
    [ -n "$f" ] || { echo "no source for figure $n in $SRC" >&2; exit 1; }
    files="$files $f"
  done
else
  files=$(ls "$SRC"/*.jsx)
fi

# shellcheck disable=SC2086
npm_config_loglevel=error npx -y esbuild@0.24.0 $files \
  --jsx-factory=__jsxH --jsx-fragment=__jsxFrag \
  --loader:.jsx=jsx --format=cjs \
  --outdir="$TMP" --out-extension:.js=.cjs --log-level=warning

names=""
for f in $files; do names="$names $(basename "$f" .jsx)"; done
mkdir -p "$OUT"
cd "$ROOT"
# shellcheck disable=SC2086
node "$ROOT/tools/render.cjs" "$TMP" "$OUT" $names
