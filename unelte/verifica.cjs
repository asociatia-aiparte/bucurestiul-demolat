// npm test: fiecare zonă se construiește, geometria este validă, iar fișele au imagini și surse existente
const T=require('three'),fs=require('fs'),path=require('path'),B=require('../site/model.js');process.chdir(path.join(__dirname,'..'));
let erori=0;const rau=m=>{erori++;console.log('EROARE',m)};
for(const z of [undefined,'uranus','est','dudesti','sud','vac','mos','gri','enei','cot','pan','cal','obo','rah','cra','gra','alb','v1900']){const r=B(T,6,0,z);let tri=0,nan=0;for(const p of r.parts){tri+=(p.g.index?p.g.index.count:p.g.attributes.position.count)/3;for(const v of p.g.attributes.position.array)if(!Number.isFinite(v)){nan++;break}}if(nan)rau(`zona ${z||'baza'}: ${nan} piese cu coordonate invalide`);console.log((z||'baza').padEnd(8),Math.round(tri),'triunghiuri,',r.repere.length,'repere')}
global.window={};const vm=require('vm');vm.runInThisContext(fs.readFileSync('site/surse.js','utf8'));const {LOC,ZONE}=vm.runInThisContext(fs.readFileSync('site/locuri.js','utf8')+';({LOC,ZONE})');
const {DOV,FOTO,SRC,ORIG}=window,Z=new Set(ZONE.map(z=>z.id)),are=f=>fs.existsSync(f)||rau('lipsește '+f);
for(const l of LOC){if(!Z.has(l.z))rau(l.id+': zonă necunoscută '+l.z);if(l.img)are(`site/randari/${l.img}.jpg`);for(const x of l.extra)are(`site/randari/${x}.jpg`);const d=DOV[l.id];if(!d){rau(l.id+': fără surse în surse.js');continue}for(const f of d[0])FOTO[f]?are(`site/doc/${f}.jpg`):rau(l.id+': fotografie necunoscută '+f);for(const s of d[1])if(!SRC[s])rau(l.id+': sursă necunoscută '+s);if(!d[2])rau(l.id+': lipsește explicația reconstituirii')}
for(const k in ORIG)if(!LOC.some(l=>l.id===k))rau('ORIG are un loc necunoscut: '+k);
// fiecare loc fără cadru propriu are nevoie de un punct de privire în viewer, altfel pagina 3D nu pornește
{const v=require('fs').readFileSync(__dirname+'/../nou/viewer.js','utf8'),P=eval('('+v.match(/const PCT=(\{[^}]*\})/)[1]+')');for(const l of LOC)if(l.v<0&&!P[l.id])rau(l.id+': lipsește punctul de privire (PCT) din nou/viewer.js')}
console.log(LOC.length,'locuri verificate,',erori,'erori');process.exit(erori?1:0);
