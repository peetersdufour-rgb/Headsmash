#!/bin/bash
# final.sh out.png ids… : full quality and one named sheet (RARE=1 for the gold frame)
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); o=$1; shift; [ -z "$NOBUILD" ] && { timeout 110 node build.js 1 "$@" || exit 1; }
A=("$@"); n=${#A[@]}; h=$(( (n+2)/3 )); for i in 0 1 2; do B=("${A[@]:$((i*h)):$h}"); [ ${#B[@]} -gt 0 ] && (PRE=f_ timeout 100 node shots.js out/f$i.png "${B[@]}" >/dev/null) & done; wait; python3 sheet.py "$o" f_ "$@"
