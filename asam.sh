rm -rf pub; mkdir -p pub/randari; cp nou/index.html nou/app.js nou/viewer.js nou/config.js nou/miniaturi.js site/{model,look,locuri,surse,vechi19}.js site/{harta,pasi,plan1911,harta-v,pasi-v,harta-m,pasi-m,harta-g,pasi-g,harta-e,pasi-e}.png pub/; cp -r site/doc pub/doc; cp -r site/tex pub/tex
for f in $(grep -ohE "randari/[a-z0-9-]+\.jpg" pub/index.html | sort -u); do cp site/$f pub/$f || echo LIPSA $f; done
node imgs.cjs | while read n; do cp site/randari/$n.jpg pub/randari/ || echo LIPSA $n; done
ls pub/randari | wc -l; du -sh pub
