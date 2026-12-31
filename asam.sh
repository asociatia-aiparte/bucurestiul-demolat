#!/bin/bash
# asamblează modelul și pagina în pub/
cd "$(dirname "$0")"
rm -rf pub; mkdir -p pub/randari; cat src/0*.js > site/model.js && cp nou/index.html nou/app.js nou/viewer.js nou/config.js nou/miniaturi.js site/{model,look,locuri,surse,vechi19}.js site/{harta,pasi,plan1911,harta-v,pasi-v}.png pub/; cp -r site/doc pub/doc
for f in $(grep -ohE "randari/[a-z0-9-]+\.jpg" pub/index.html | sort -u); do cp site/$f pub/$f || echo LIPSA $f; done
node imgs.cjs | while read n; do cp site/randari/$n.jpg pub/randari/ || echo LIPSA $n; done
ls pub/randari | wc -l; du -sh pub
