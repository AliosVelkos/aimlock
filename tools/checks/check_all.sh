#!/bin/bash
# full automatic check – runs before every new version; any FAIL stops the release
cd /home/claude/work && python3 build.py > /tmp/chk_build.txt; cat /tmp/chk_build.txt
grep -q "LANG CHECK: OK" /tmp/chk_build.txt || { echo "RELEASE BLOCKED: language check"; exit 1; }
curl -s -o /dev/null localhost:8765/ || { (cd /tmp/site && setsid nohup python3 -m http.server 8765 </dev/null >/dev/null 2>&1 &); sleep 1; }
cd /tmp && node /home/claude/work/checks/runtime.js || { echo "RELEASE BLOCKED: runtime check"; exit 1; }
node -e "const s=require('fs').readFileSync('/home/claude/aimlock.html','utf8');for(const m of s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g))new Function(m[1]);console.log('SYNTAX CHECK: OK')" || { echo "RELEASE BLOCKED: syntax"; exit 1; }
echo "ALL CHECKS PASSED"
