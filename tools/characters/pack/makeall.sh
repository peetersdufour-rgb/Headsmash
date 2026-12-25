#!/bin/bash
# all characters, four at a time (skips what is done)
cd "$(dirname "$0")"; T0=$SECONDS; node -e 'console.log(Object.keys(JSON.parse(require("fs").readFileSync("../ch3/names.json"))).join("\n"))' | while read i; do [ -f files/$i.l.bin.gz -a -f inf/$i.json -a "$1" != all ] || echo $i; done | xargs -P 4 -n 6 sh -c 'timeout 400 node make.js "$@"' _ ; echo "ALL DONE in $((SECONDS-T0)) s"
