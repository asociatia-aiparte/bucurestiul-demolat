#!/bin/bash
# bl/randeaza.sh "nume nume…" W H spp
cd "$(dirname "$0")/.."
W=${2:-1280};H=${3:-720};S=${4:-30};mkdir -p bl/out
L="$1" node -e "const L=process.env.L.split(' ');const C=JSON.parse(require('fs').readFileSync('bl/cadre.json')).filter(c=>process.env.L==='toate'||L.includes(c[0]));const G={};C.forEach(c=>(G[c[1]]??=[]).push(c));let i=0;for(const z in G)for(let k=0;k<G[z].length;k+=6){require('fs').writeFileSync('/tmp/gr'+i+'.json',JSON.stringify(G[z].slice(k,k+6)));console.log(z,'/tmp/gr'+i+'.json',G[z].slice(k,k+6).map(c=>c[0]).join(' '));i++}" > /tmp/grupe
while read z f n;do node --max-old-space-size=5000 bl/exp2.cjs $z ${QS:-1} $f >> bl/jurnal.txt 2>&1
 for x in $n;do node bl/tex.cjs bl/ies/$x >/dev/null 2>&1
  C=$(node -e "const J=JSON.parse(require('fs').readFileSync('bl/ies/$x.json'));const az=Math.atan2(J.cam[0]-J.tinta[0],-(J.cam[2]-J.tinta[2]))*180/Math.PI+(J.so??48);console.log(JSON.stringify({cam:J.cam,tinta:J.tinta,fov:J.fov,soare:[J.el??38,az],isoare:1,lnor:8,nor:J.nor??5.1,exp:J.exp??(J.mod==='noapte'||J.mod?.startsWith('int')?0:-3.45),mod:J.mod,...(J.mod==='noapte'?{ceata:.012}:{})}))")
  python3 bl/ren.py bl/ies/$x "$C" bl/out/$x.jpg $W $H $S >> bl/jurnal.txt 2>&1; echo $x $(date +%H:%M:%S) >> bl/gata.txt; rm -f bl/ies/$x.bin; done; done < /tmp/grupe
echo GATA >> bl/gata.txt
