rm -rf pub; mkdir -p pub/randari; cp nou/index.html nou/app.js nou/viewer.js nou/config.js nou/miniaturi.js site/{model,look,locuri,surse,vechi19,istorii,zone}.js site/{harta,pasi,plan1911,harta-v,pasi-v,harta-m,pasi-m,harta-g,pasi-g,harta-e,pasi-e,harta-c,pasi-c,harta-p,pasi-p,harta-l,pasi-l,harta-o,pasi-o,harta-r,pasi-r,harta-n,pasi-n,harta-t,pasi-t,harta-a,pasi-a}.png pub/; cp -r site/doc pub/doc; cp -r site/tex pub/tex
for f in $(grep -ohE "randari/[a-z0-9-]+\.jpg" pub/index.html | sort -u); do cp site/$f pub/$f || echo LIPSA $f; done
node imgs.cjs | while read n; do cp site/randari/$n.jpg pub/randari/ || echo LIPSA $n; done
cp site/atlas/*.jpg pub/randari/
ls pub/randari | wc -l; du -sh pub
python3 en/face.py pub
mkdir -p pub/poze; cp site/poze/*.webp pub/poze/ 2>/dev/null
node unelte/breviar.cjs pub
