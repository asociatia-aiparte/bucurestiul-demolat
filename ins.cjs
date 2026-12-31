const fs=require('fs'),T=require('three');let s=fs.readFileSync(process.argv[2]||'/tmp/m2.js','utf8');
s=s.replace(/function kvartH\(p,/,"function kvartH(p,...r){(globalThis.__K??=[]).push(p.map(q=>[...q]));return kvartH_(p,...r)}function kvartH_(p,");
s=s.replace(/return\{parts/,"globalThis.__D={reg:listaD(),regiuni:{uranus:UD.r,est:REGE,sud:REGA,sudB:REGB,sudC:REGC},UDb:UD.b,uoc:UOC.map(r=>r[2]),apa:[[...DAMB_S,...DAMB_N],[...RE_N,...RE_S]],RD:REGD,rep:REPERE.map(r=>[r.t,r.p])};return{parts");
fs.writeFileSync('/tmp/mins.js',s);const B=require('/tmp/mins.js'),O={};for(const z of [undefined,'uranus','est','sud','dudesti']){globalThis.__K=[];const r=B(T,4,0,z);O[z||'baza']={K:__K,...__D,st:r.strazi};console.log(z,__K.length,r.strazi.length)}
fs.writeFileSync('hm/ins.json',JSON.stringify(O));
