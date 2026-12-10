#!/bin/bash
# runs the regression suites one after another; summary in runall.out
cd /tmp/claude-0/s/017389373754/scratchpad
: > runall.out
for t in "$@"; do
  start=$(date +%s)
  timeout 1500 node $t > logs_$t.out 2>&1; code=$?
  res=$(grep -v '^\[pid' logs_$t.out | grep -E "ALL PASS|FAILED|FAIL " | tr '\n' ' ' | cut -c1-300)
  echo "$t exit=$code $(( $(date +%s)-start ))s :: $res" >> runall.out
done
echo DONE >> runall.out
